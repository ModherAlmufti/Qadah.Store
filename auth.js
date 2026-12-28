/* قدّاح: حسابات الزبائن (دخول بالهاتف أو البريد أو Google).
   مفتاح التشغيل: غيّر LOGIN_ENABLED إلى true عند الإطلاق. وهو false الآن، فلا يتغير شيء في المتجر.
   لا يُحمَّل supabase.js إلا عند الحاجة إليه (صفحة الدخول، أو السلة عند فتح إتمام الطلب). */
(function () {
  var tr = window.T || function (x) { return x; };
  "use strict";
  var LOGIN_ENABLED = true;
  // للاختبار قبل الإطلاق: في متصفحك فقط، شغّل في الكونسول  localStorage.setItem("qadah_login_test","1")  ثم حدّث الصفحة.
  // لإيقافه:  localStorage.removeItem("qadah_login_test")   (لا يؤثر على أي زائر آخر)
  try { if (localStorage.getItem("qadah_login_test") === "1") LOGIN_ENABLED = true; } catch (e) {}
  // طرق الدخول المتاحة. فعّل البريد وGoogle فقط بعد إعداد SMTP ومفتاح Google في Supabase.
  var METHODS = { phone: true, email: true, google: true };
  // اختبار البريد قبل إتاحته للجميع: في متصفحك فقط، شغّل في الكونسول  localStorage.setItem("qadah_email_test","1")  ثم حدّث الصفحة.
  // لإيقافه:  localStorage.removeItem("qadah_email_test")
  try { if (localStorage.getItem("qadah_email_test") === "1") METHODS.email = true; } catch (e) {}
  // اختبار Google قبل إتاحته للجميع: في متصفحك فقط، شغّل في الكونسول  localStorage.setItem("qadah_google_test","1")  ثم حدّث الصفحة.
  // لإيقافه:  localStorage.removeItem("qadah_google_test")
  try { if (localStorage.getItem("qadah_google_test") === "1") METHODS.google = true; } catch (e) {}

  var SUPABASE_URL = "https://tsqkqoibfxachknfmzjj.supabase.co";
  var SUPABASE_KEY = "sb_publishable_JyCAQnMnltVq9nESIZjNew_St2FI6Ch"; // publishable (عام)

  var sbPromise = null;
  function client() {
    if (sbPromise) return sbPromise;
    sbPromise = new Promise(function (resolve, reject) {
      function make() {
        try {
          resolve(window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" },
          }));
        } catch (e) { reject(e); }
      }
      if (window.supabase && window.supabase.createClient) return make();
      var s = document.createElement("script");
      s.src = "supabase.js";
      s.onload = make;
      s.onerror = function () { sbPromise = null; reject(new Error("load_failed")); };
      document.head.appendChild(s);
    });
    return sbPromise;
  }

  // رقم عراقي: يقبل 0770..، 770..، +964.. ويرجع +9647XXXXXXXXX أو null (نفس قاعدة قاعدة البيانات)
  function normalizePhone(p) {
    var d = String(p || "").replace(/[^0-9]/g, "");
    if (d.indexOf("00964") === 0) d = d.slice(5);
    else if (d.indexOf("964") === 0) d = d.slice(3);
    else if (d.indexOf("0") === 0) d = d.slice(1);
    return /^7[0-9]{9}$/.test(d) ? "+964" + d : null;
  }

  // يسمح فقط بصفحة من نفس الموقع (يمنع التحويل إلى موقع آخر)
  function safeNext(n) {
    n = String(n || "");
    return /^[a-z0-9_\-]+\.html(\?[a-zA-Z0-9_=&\-%.]*)?$/.test(n) ? n : "cart.html";
  }

  function captcha() {
    return typeof window.qadahCaptchaToken === "function" ? window.qadahCaptchaToken() : undefined;
  }

  async function session() {
    var sb = await client();
    var r = await sb.auth.getSession();
    return (r && r.data && r.data.session) || null;
  }

  async function account() {
    var sb = await client();
    var s = await session();
    if (!s) return null;
    var r = await sb.from("customers").select("name,phone,email").eq("auth_user_id", s.user.id).maybeSingle();
    if (r.error) throw r.error;
    return r.data && r.data.name && r.data.phone ? r.data : null;
  }

  async function saveAccount(name, phone) {
    var sb = await client();
    var r = await sb.rpc("save_my_account", { p_name: name, p_phone: phone });
    if (r.error) throw r.error;
    return r.data;
  }

  async function sendPhoneCode(phone) {
    var sb = await client();
    var r = await sb.auth.signInWithOtp({ phone: phone, options: { channel: "sms", captchaToken: captcha() } });
    if (r.error) throw r.error;
  }
  async function verifyPhoneCode(phone, code) {
    var sb = await client();
    var r = await sb.auth.verifyOtp({ phone: phone, token: code, type: "sms" });
    if (r.error) throw r.error;
    return r.data;
  }
  async function sendEmailCode(email) {
    var sb = await client();
    var r = await sb.auth.signInWithOtp({ email: email, options: { shouldCreateUser: true, captchaToken: captcha() } });
    if (r.error) throw r.error;
  }
  async function verifyEmailCode(email, code) {
    var sb = await client();
    var r = await sb.auth.verifyOtp({ email: email, token: code, type: "email" });
    if (r.error) throw r.error;
    return r.data;
  }
  async function google(next) {
    var sb = await client();
    var back = location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html?next=" + encodeURIComponent(safeNext(next));
    var r = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back } });
    if (r.error) throw r.error;
  }
  async function signOut() {
    var sb = await client();
    await sb.auth.signOut();
  }
  async function accessToken() {
    var s = await session();
    return s ? s.access_token : null;
  }

  // رسالة عربية مفهومة من أخطاء Supabase
  function arabicError(e) {
    var m = String((e && (e.message || e.error_description)) || "").toLowerCase();
    var code = String((e && e.code) || "").toLowerCase();
    if (code === "over_sms_send_rate_limit" || code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || m.indexOf("rate limit") > -1 || m.indexOf("too many") > -1)
      return tr("طلبات كثيرة. انتظر دقيقة ثم حاول مرة ثانية.");
    if (m.indexOf("expired") > -1 || m.indexOf("invalid") > -1 && m.indexOf("token") > -1 || code === "otp_expired")
      return tr("الرمز غير صحيح أو انتهت صلاحيته. اطلب رمزاً جديداً.");
    if (m.indexOf("invalid phone") > -1 || m.indexOf("invalid name") > -1) return tr("تأكد من الاسم ورقم الهاتف.");
    if (m.indexOf("failed to fetch") > -1 || m.indexOf("load_failed") > -1 || m.indexOf("network") > -1) return tr("تعذّر الاتصال. تحقق من الإنترنت وحاول مرة ثانية.");
    if (m.indexOf("provider is not enabled") > -1 || m.indexOf("unsupported") > -1) return tr("هذه الطريقة غير متاحة حالياً.");
    return tr("تعذّر إكمال العملية. حاول مرة ثانية.");
  }

  // رابط "الدخول / حسابي" في ترويسة الصفحات (فقط عند التشغيل)
  function injectHeaderLink() {
    if (!LOGIN_ENABLED) return;
    var box = document.querySelector(".head-actions");
    if (!box || box.querySelector("[data-login-link]")) return;
    var a = document.createElement("a");
    a.className = "icon-btn";
    a.href = "login.html?next=" + encodeURIComponent(safeNext(location.pathname.split("/").pop() || "index.html"));
    a.setAttribute("data-login-link", "1");
    a.setAttribute("aria-label", tr("الدخول وحسابي"));
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-5 8-5s6.5 1 8 5"/></svg>';
    box.insertBefore(a, box.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectHeaderLink);
  else injectHeaderLink();

  window.QadahAuth = {
    enabled: LOGIN_ENABLED, methods: METHODS, client: client,
    normalizePhone: normalizePhone, safeNext: safeNext, arabicError: arabicError,
    session: session, account: account, saveAccount: saveAccount, accessToken: accessToken,
    sendPhoneCode: sendPhoneCode, verifyPhoneCode: verifyPhoneCode,
    sendEmailCode: sendEmailCode, verifyEmailCode: verifyEmailCode, google: google, signOut: signOut,
  };
})();
