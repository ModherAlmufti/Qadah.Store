/* meta-pixel.js: Meta Pixel لمتجر قدّاح (21 Dec 2026)
   لا يُرسل من المتصفح أي اسم أو هاتف أو إيميل أو عنوان أو رسالة إهداء:
   فقط أرقام المنتجات والأسعار والكميات ورقم الطلب.
   كل دالة داخل try: مانع الإعلانات أو عطل Meta لا يوقف السلة أو الدفع. */
(function () {
  "use strict";

  var PIXEL_ID = "2420423335427525"; // dataset "Qadah website" (رقم عام)

  // تبقى false حتى يُنشر جزء Supabase (SQL ثم الدوال). بعدها فقط اجعلها true.
  var SERVER_READY = false;

  var FBCLID_KEY = "qadah_meta_fbclid";

  function safe(fn) {
    return function () {
      try { return fn.apply(null, arguments); } catch (e) { return null; }
    };
  }

  // صفحة العودة من تسجيل الدخول تحمل رمزًا في الرابط: لا نحمّل Meta عليها
  var sensitiveUrl = /[?&#](code|access_token|refresh_token|token_hash)=/.test(location.search + location.hash);

  safe(function () {
    var id = new URLSearchParams(location.search).get("fbclid");
    if (id) localStorage.setItem(FBCLID_KEY, JSON.stringify({ id: id, at: Date.now() }));
  })();

  if (!sensitiveUrl) {
    safe(function () {
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

      window.fbq.disablePushState = true;            // PageView واحد لكل صفحة
      window.fbq("set", "autoConfig", false, PIXEL_ID); // لا يقرأ الأزرار أو الحقول تلقائيًا
      window.fbq("init", PIXEL_ID);                  // بدون أي بيانات زبون
      window.fbq("track", "PageView");
    })();
  }

  function track(name, data, eventId) {
    if (sensitiveUrl || !window.fbq) return;
    if (eventId) window.fbq("track", name, data, { eventID: eventId });
    else window.fbq("track", name, data);
  }

  function pid(id) { return "qadah-" + id; }

  function productData(p, qty) {
    qty = qty || 1;
    var price = Number(p.price) || 0;
    return {
      content_type: "product",
      content_ids: [pid(p.id)],
      contents: [{ id: pid(p.id), quantity: qty, item_price: price }],
      value: price * qty,
      currency: "IQD"
    };
  }

  // items = [{ id, qty }] من cart.js ، و map = id -> منتج (قد تكون غير موجودة)
  function cartData(items, map) {
    var d = { content_type: "product", content_ids: [], contents: [], num_items: 0, currency: "IQD" };
    var sum = 0;
    (items || []).forEach(function (i) {
      var line = { id: pid(i.id), quantity: i.qty };
      var p = map && map[i.id];
      if (p) { line.item_price = Number(p.price) || 0; sum += line.item_price * i.qty; }
      d.content_ids.push(line.id);
      d.contents.push(line);
      d.num_items += i.qty;
    });
    if (map) d.value = sum;
    return d;
  }

  var lastCheckout = "";

  function cookie(name) {
    var m = document.cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
    return m ? m[1] : null;
  }

  window.QadahPixel = {
    viewContent: safe(function (p) { track("ViewContent", productData(p)); }),
    addToCart: safe(function (p, qty) { track("AddToCart", productData(p, qty)); }),
    addToWishlist: safe(function (p) { track("AddToWishlist", productData(p)); }),

    initiateCheckout: safe(function (items, map) {
      var key = JSON.stringify(items);
      if (key === lastCheckout) return; // إعادة فتح نفس السلة لا تُحسب مرة ثانية
      lastCheckout = key;
      track("InitiateCheckout", cartData(items, map));
    }),

    addPaymentInfo: safe(function (o) {
      var d = cartData(window.Cart ? window.Cart.all() : []);
      d.value = Number(o.total) || 0;
      track("AddPaymentInfo", d);
    }),

    // مرة واحدة لكل طلب. نفس event_id يرسله الخادم فيدمج Meta الاثنين.
    purchase: safe(function (o, items) {
      if (!o || !o.order_code || !(Number(o.total) > 0)) return;
      var flag = "qadah_meta_purchase_" + o.order_code;
      try { if (localStorage.getItem(flag)) return; } catch (e) {}
      var d = cartData(items);
      d.value = Number(o.total);
      d.order_id = o.order_code;
      track("Purchase", d, "purchase-" + o.order_code);
      try { localStorage.setItem(flag, "1"); } catch (e) {}
    }),

    // يُرسل مع create_order ليستعمله الخادم لاحقًا في Conversions API
    serverContext: safe(function () {
      if (!SERVER_READY) return null;
      var fbc = cookie("_fbc");
      if (!fbc) {
        try {
          var c = JSON.parse(localStorage.getItem(FBCLID_KEY) || "null");
          if (c && c.id && Date.now() - c.at < 90 * 24 * 3600 * 1000) fbc = "fb.1." + c.at + "." + c.id;
        } catch (e) {}
      }
      return { fbp: cookie("_fbp"), fbc: fbc, event_source_url: location.origin + location.pathname };
    })
  };
})();
