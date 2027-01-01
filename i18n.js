/* Qadah store language layer (Arabic default, English).
   The Arabic text itself is the key: in Arabic mode T() returns it unchanged.
   Customer data sent to the server (address, names) is never translated here.
   Switch: header button, or ?lang=en / ?lang=ar on any page. */
(function () {
  "use strict";
  var KEY = "qadah_lang";
  var q = null, saved = null;
  try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var lang = (q === "en" || q === "ar") ? q : (saved === "en" ? "en" : "ar");
  if (q === "en" || q === "ar") { try { localStorage.setItem(KEY, q); } catch (e) {} }
  var EN = lang === "en";

  var D = {
    /* header, footer, shared */
    "توصيل مجاني للطلبات فوق ١٥٠٬٠٠٠ د.ع · بغداد في نفس اليوم": "Free delivery on orders over 150,000 IQD · Same day in Baghdad",
    "قدّاح": "Qadah", "د.ع": "IQD", "، ": ", ",
    "قدّاح، الصفحة الرئيسية": "Qadah, home page", "القائمة الرئيسية": "Main menu",
    "المناسبات": "Occasions", "كل الهدايا": "All gifts", "محتار ماذا تهدي؟": "Not sure what to give?",
    "المساعدة": "Help", "المفضلة": "Favourites", "السلة": "Cart", "تسوّق": "Shop", "واتساب": "WhatsApp",
    "اتصل بنا": "Call us", "سياسة الخصوصية": "Privacy Policy", "الدخول وحسابي": "Sign in and my account",
    /* page titles */
    "قدّاح · هدايا وورد بنفس اليوم في بغداد": "Qadah · Same-day flowers and gifts in Baghdad",
    "قدّاح: ورد فاخر وهدايا مختارة بعناية، تصل لمن تحب في بغداد بنفس اليوم، مع بطاقة بكلماتك أنت.": "Qadah: fine flowers and carefully chosen gifts, delivered the same day in Baghdad, with a card in your own words.",
    "قدّاح · سلة المشتريات": "Qadah · Your cart", "قدّاح · الدفع": "Qadah · Payment", "قدّاح · الدخول": "Qadah · Sign in",
    "قدّاح · تفاصيل الهدية": "Qadah · Gift details", "سياسة الخصوصية · قدّاح | Privacy Policy · Qadah": "Privacy Policy · Qadah",
    "© قدّاح": "© Qadah", "قدّاح · Qadah": "Qadah", "— Al Hanoot for General Trading CO.L.L · بغداد، العراق": "— Al Hanoot for General Trading CO.L.L · Baghdad, Iraq",
    /* home */
    "هديتك تبدأ": "Your gift starts", "من الشعور": "with a feeling",
    "ورد فاخر وهدايا مختارة بعناية، تصل لمن تحب في بغداد بنفس اليوم، مع بطاقة بكلماتك أنت.": "Fine flowers and carefully chosen gifts, delivered to your loved ones in Baghdad the same day, with a card in your own words.",
    "أرسل هدية": "Send a gift", "ساعدني أختار": "Help me choose", "توصيل في نفس اليوم ببغداد": "Same-day delivery in Baghdad",
    "لماذا قدّاح": "Why Qadah", "توصيل بنفس اليوم": "Same-day delivery", "داخل بغداد": "Within Baghdad",
    "تنسيق عند الطلب": "Arranged to order", "يُجهّز خصيصاً لطلبك": "Prepared just for your order",
    "بطاقة بكلماتك": "A card in your words", "رسالة شخصية مع كل هدية": "A personal message with every gift",
    "دعم عبر واتساب": "WhatsApp support", "قبل الطلب وبعده": "Before and after you order",
    "ماذا تريد أن تقول؟": "What do you want to say?", "اختر الشعور، ونعرض لك الهدايا المناسبة.": "Pick a feeling and we will show you the right gifts.",
    "لمن الهدية": "Who is the gift for", "ابحث": "Search", "ابحث باسم الهدية أو رقمها": "Search by gift name or number",
    "عرض الكل": "Show all", "النوع": "Type", "اللون": "Colour", "النوع:": "Type:", "اللون:": "Colour:",
    "ثلاثة أسئلة سريعة، ونقترح لك الأنسب.": "Three quick questions and we will suggest the best match.",
    "نحن هنا لمساعدتك": "We are here to help", "في اختيار الهدية، أو لمتابعة طلبك برقمه، تواصل معنا عبر واتساب.": "To choose a gift or follow up on your order number, message us on WhatsApp.",
    "تواصل عبر واتساب": "Message us on WhatsApp",
    "الأكثر طلباً": "Best seller", "جديد": "New", "بريميوم": "Premium", "مختارة لك": "Picked for you",
    "أقل من ٧٥ ألف": "Under 75,000", "من ٧٥ إلى ١٥٠ ألف": "75,000 to 150,000", "أكثر من ١٥٠ ألف": "Over 150,000", "لا يهم": "Any budget",
    "تعذّر تحميل الهدايا": "Could not load the gifts", "تحقق من اتصالك بالإنترنت، ثم أعد تحميل الصفحة.": "Check your internet connection, then reload the page.",
    "لا توجد هدايا حالياً": "No gifts right now", "نجهّز تشكيلتنا، عد قريباً.": "We are preparing our collection. Come back soon.",
    "لا توجد هدايا": "No gifts", "هدية واحدة": "1 gift", "هديتان": "2 gifts", "{n} هدايا": "{n} gifts", "{n} هدية": "{n} gifts",
    "إزالة من المفضلة": "Remove from favourites", "أضف إلى المفضلة": "Add to favourites",
    "باقة من قدّاح": "A Qadah bouquet", "من تشكيلتنا": "From our collection", "اسحب للمزيد": "Swipe for more", "أصناف مختارة": "Selected items",
    "الكل": "All", "لمن؟": "For whom?", "يصل اليوم": "Arrives today", "أضف {x} إلى السلة": "Add {x} to cart", "أضف للسلة": "Add to cart",
    "لا توجد هدايا في المفضلة بعد": "No favourites yet", "اضغط على القلب في أي هدية لتحفظها هنا.": "Tap the heart on any gift to save it here.",
    "لا توجد هدايا مطابقة": "No matching gifts", "جرّب نوعاً أو مناسبة أو لوناً آخر، أو امسح البحث.": "Try another type, occasion or colour, or clear the search.",
    "أُضيفت «{x}» إلى السلة": "Added “{x}” to your cart", "إتمام الطلب": "Checkout", "تحميل": "Loading", "تحميل اسم الهدية": "Loading gift name",
    "قدّاح · طلباتي": "Qadah · My orders", "طلباتي": "My orders", "الطلب الحالي": "Current order", "الطلبات الحالية": "Current orders", "طلبات سابقة": "Past orders", "تتبع الطلب": "Track order", "اطلب مرة ثانية": "Order again", "تم الاستلام": "Received", "قيد التحضير": "Preparing", "في الطريق": "On the way", "تم التوصيل": "Delivered", "استلمنا طلبك": "We received your order", "نحضّر هديتك": "We are preparing your gift", "هديتك في الطريق": "Your gift is on the way", "تم توصيل هديتك": "Your gift was delivered", "ملغى": "Cancelled", "بانتظار الدفع": "Awaiting payment", "هذا الطلب ملغى": "This order was cancelled", "أكمل الدفع": "Complete payment", "رجوع إلى طلباتي": "Back to my orders", "تفاصيل التوصيل": "Delivery details", "المستلم": "Recipient", "العنوان": "Address", "الموعد": "Delivery time", "ملخص الطلب": "Order summary", "أجور التوصيل": "Delivery fee", "حالة الدفع": "Payment", "مدفوع": "Paid", "غير مدفوع": "Not paid", "مرحباً، عندي سؤال عن الطلب {x}": "Hello, I have a question about order {x}", "لا توجد طلبات على هذا الحساب بعد.": "There are no orders on this account yet.", "غير متوفر حالياً": "Not available now", "أضف المتوفر إلى السلة": "Add available items to cart", "تعذّر تحميل الطلبات. تحقق من الإنترنت وحاول مرة ثانية.": "Could not load your orders. Check your connection and try again.", "و{n} غيره": "and {n} more",
    "أخبر المستلم": "Tell the recipient", "تُرسل من واتسابك وباسمك، بدون السعر.": "Sent from your own WhatsApp and in your name, without the price.", "مرحباً {x}، أرسلت لك هدية وهي في الطريق إليك الآن.": "Hi {x}, I sent you a gift and it is on its way to you now.",
    "إعادة المحاولة": "Try again", "عرض كل الهدايا": "Show all gifts", "هدايا أخرى": "More gifts",
    "لمن الهدية؟": "Who is the gift for?", "لأي شخص": "Anyone", "ما المناسبة؟": "What is the occasion?", "كم ميزانيتك تقريباً؟": "What is your rough budget?",
    "السؤال {a} من {b}": "Question {a} of {b}", "رجوع للسؤال السابق": "Back to the previous question",
    "اخترنا لك {x}": "We picked {x} for you", "لم نجد تطابقاً كاملاً، هذه أقرب الخيارات": "No exact match. These are the closest options",
    "اعرض كل المطابق": "Show all matches", "من جديد": "Start over",
    /* product */
    "مسار التصفح": "Breadcrumb", "الرئيسية": "Home", "الكمية": "Quantity", "زيادة الكمية": "Increase quantity", "إنقاص الكمية": "Decrease quantity",
    "توصيل بنفس اليوم داخل بغداد": "Same-day delivery within Baghdad", "تختار يوم ووقت التوصيل عند إتمام الطلب.": "Choose the delivery day and time at checkout.",
    "اكتب رسالتك للمستلم عند إتمام الطلب، ونرفقها مع الهدية.": "Write your message at checkout and we will attach it to the gift.",
    "سؤال عن هذه الهدية؟": "A question about this gift?", "راسلنا على واتساب": "Message us on WhatsApp", "عن الهدية": "About this gift",
    "قد تعجبك أيضاً": "You may also like", "لم نجد هذه الهدية": "Gift not found", "الرابط غير صحيح أو الهدية لم تعد متوفرة.": "The link is wrong or the gift is no longer available.",
    "تصفّح كل الهدايا": "Browse all gifts", "هدية": "Gift", "رقم الهدية: {x}": "Gift number: {x}",
    "مرحباً، عندي سؤال عن: {x}": "Hello, I have a question about: {x}", " (رقم {x})": " (number {x})",
    "هدايا أخرى لـ {x}": "More gifts: {x}", "أُضيفت إلى السلة ({n})": "Added to your cart ({n})",
    "حُفظت في المفضلة": "Saved to favourites", "عرض المفضلة": "View favourites", "أُزيلت من المفضلة": "Removed from favourites",
    "الرابط غير مكتمل": "Incomplete link", "لم تُحدد أي هدية. ارجع واختر هدية.": "No gift selected. Go back and choose one.",
    "تعذّر تحميل الهدية": "Could not load this gift", "حدث خطأ أثناء جلب البيانات. جرّب تحديث الصفحة.": "Something went wrong. Try refreshing the page.",
    "الهدية غير موجودة أو لم تعد متوفرة.": "This gift does not exist or is no longer available.",
    "الصورة السابقة": "Previous photo", "الصورة التالية": "Next photo", "الصورة {a} من {b}": "Photo {a} of {b}", "صور الهدية، {n} صور": "Gift photos, {n} photos",
    /* cart and checkout */
    "سلة المشتريات": "Your cart", "جارٍ تحميل السلة…": "Loading your cart…", "سلتك فارغة": "Your cart is empty",
    "ما أضفت أي منتج بعد. تصفّح الكتالوج واختر باقاتك.": "You have not added anything yet. Browse the catalog and pick your bouquets.",
    "تصفّح الكتالوج": "Browse the catalog", "تعذّر تحميل السلة": "Could not load the cart", "صار خطأ أثناء جلب البيانات. جرّب تحديث الصفحة.": "Something went wrong. Try refreshing the page.",
    "العودة للكتالوج": "Back to the catalog", "الملخّص": "Summary", "عدد القطع": "Items", "المجموع الفرعي": "Subtotal", "التوصيل": "Delivery", "مجاني": "Free",
    "الإجمالي": "Total", "متابعة التسوّق": "Continue shopping",
    "عبّي بيانات الطلب. الأسعار تُحسب من الخادم عند التأكيد.": "Fill in your order details. Prices are confirmed by our server when you place the order.",
    "بيانات صاحب الطلب": "Your details", "الاسم": "Name", "رقم الهاتف": "Phone number", "البريد (اختياري)": "Email (optional)",
    "هذه بيانات حسابك.": "These are your account details.", "تعديل": "Edit", "بيانات المستلم": "Recipient details",
    "اسم المستلم": "Recipient name", "هاتف المستلم": "Recipient phone", "تعذّر تحميل خيارات التوصيل.": "Could not load delivery options.",
    "المحافظة": "Governorate", "المنطقة": "Area", "جارٍ التحميل…": "Loading…", "اختر المنطقة": "Choose the area",
    "أقرب نقطة دالة": "Nearest landmark", "مثال: قرب مجمع المنصور مول": "Example: near Al Mansour Mall",
    "تفاصيل العنوان (اختياري)": "Address details (optional)", "الشارع، رقم الدار أو العمارة": "Street, house or building number",
    "يوم التوصيل": "Delivery day", "الفترة": "Time slot", "اختر اليوم أولاً": "Choose the day first",
    "ملاحظات التوصيل (اختياري)": "Delivery notes (optional)", "رسالة الهدية (اختياري)": "Gift message (optional)",
    "تأكيد الطلب": "Place order", "رجوع": "Back", "تم استلام طلبك": "We received your order", "راح نتواصل وياك لتأكيد الطلب والدفع.": "We will contact you to confirm the order and payment.",
    "إنقاص": "Decrease", "زيادة": "Increase", "حذف": "Remove", "منتج": "Item", "{x} للقطعة": "{x} each",
    "م": "PM", "ص": "AM", "{x} (قريباً)": "{x} (coming soon)", "لا توجد مناطق متاحة حالياً": "No areas available right now",
    "التوصيل بنفس اليوم غير متاح حالياً، أقرب يوم للتوصيل هو غداً.": "Same-day delivery is not available right now. The earliest day is tomorrow.",
    "انتهى وقت استقبال طلبات اليوم (آخر موعد {x})، أقرب يوم للتوصيل هو غداً.": "Today's order window has closed (cutoff {x}). The earliest day is tomorrow.",
    "اختر الفترة": "Choose a time slot", "انتهت": "ended", "لا توجد فترات متاحة لهذا اليوم": "No time slots left for this day",
    "هذه الفترة لم تعد متاحة. اختر فترة أخرى.": "This time slot is no longer available. Choose another one.",
    "هذه المنطقة غير متاحة حالياً. اختر منطقة أخرى.": "This area is not available right now. Choose another one.",
    "التوصيل بنفس اليوم غير متاح حالياً. اختر يوماً آخر.": "Same-day delivery is not available right now. Choose another day.",
    "انتهى وقت طلبات اليوم. اختر يوم الغد أو بعده.": "Today's order window has closed. Choose tomorrow or later.",
    "انتهت هذه الفترة لليوم. اختر فترة أخرى.": "This time slot has passed for today. Choose another one.",
    "الرجاء اختيار يوم التوصيل.": "Please choose a delivery day.", "الرجاء اختيار فترة التوصيل.": "Please choose a time slot.",
    "الرجاء اختيار المنطقة.": "Please choose the area.", "الرجاء كتابة أقرب نقطة دالة.": "Please enter the nearest landmark.",
    "هذه المحافظة غير متاحة للتوصيل حالياً.": "We do not deliver to this governorate yet.",
    "تعذّر التحقق من حسابك. حاول مرة ثانية.": "Could not check your account. Please try again.", "السلة فارغة": "Your cart is empty",
    "الرجاء إدخال الاسم ورقم الهاتف": "Please enter your name and phone number", "لا تُظهروا اسمي ورقمي وبريدي للمورد": "Do not show my name, phone or email to the supplier", "أرسلوا لي تحديثات هذا الطلب على واتساب": "Send me updates about this order on WhatsApp", "تبقى بياناتك لدى قدّاح فقط لمتابعة الطلب، ولا يُكتب اسمك على بطاقة الهدية.": "Only Qadah keeps your details, to follow up on the order. Your name will not be written on the gift card.", "الرجاء إدخال اسم المستلم وهاتفه": "Please enter the recipient's name and phone",
    "خيارات التوصيل غير محمّلة. اضغط إعادة المحاولة أعلاه.": "Delivery options have not loaded. Tap Try again above.",
    "الرجاء اختيار المحافظة": "Please choose the governorate", "الرجاء اختيار المنطقة": "Please choose the area",
    "الرجاء كتابة أقرب نقطة دالة": "Please enter the nearest landmark", "الرجاء اختيار يوم التوصيل": "Please choose a delivery day",
    "اليوم المختار غير متاح. اختر اليوم أو بعده": "That day is not available. Choose today or later",
    "اليوم المختار غير متاح. اختر الغد أو بعده": "That day is not available. Choose tomorrow or later",
    "الرجاء اختيار فترة التوصيل": "Please choose a time slot", "جارٍ الإرسال…": "Sending…",
    "تعذّر إنشاء الطلب. {x}": "Could not create the order. {x}", "رمز {x}": "Error {x}",
    "جارٍ فتح صفحة الدفع…": "Opening the payment page…", "الإجمالي: {x}": "Total: {x}", "خطأ بالاتصال. حاول مرة ثانية.": "Connection error. Please try again.",
    /* payment */
    "جارٍ التحقق من الدفع…": "Checking your payment…", "تحتاج مساعدة؟ واتساب": "Need help? WhatsApp",
    "تم الدفع واستلام طلبك": "Payment received and order confirmed", "شكراً لك. نبدأ بتجهيز هديتك الآن.": "Thank you. We are starting on your gift now.",
    "تم استرجاع المبلغ": "Payment refunded", "أُعيد مبلغ هذا الطلب إلى بطاقتك.": "The amount for this order was returned to your card.",
    "العودة للرئيسية": "Back to home", "نتأكد من الدفع": "Confirming your payment",
    "لم يصلنا تأكيد الدفع بعد. هذا يأخذ لحظات عادةً.": "We have not received the payment confirmation yet. This usually takes a few moments.",
    "تحقق من الدفع": "Check payment", "لم أكمل الدفع، افتح صفحة الدفع": "I did not finish paying, open the payment page",
    "لم تتم عملية الدفع": "Payment was not completed", "لم يُخصم أي مبلغ من بطاقتك. طلبك محفوظ ويمكنك المحاولة مرة ثانية.": "Your card was not charged. Your order is saved and you can try again.",
    "العودة إلى السلة": "Back to the cart", "حاول مرة ثانية": "Try again", "لا يوجد طلب": "No order", "لم نجد رقم طلب في الرابط.": "There is no order number in the link.",
    "جارٍ التحقق…": "Checking…", "تعذّر الاتصال": "Could not connect", "تحقق من الإنترنت وحاول مرة ثانية.": "Check your internet and try again.",
    "لم نجد الطلب": "Order not found", "تأكد من الرابط أو تواصل معنا.": "Check the link or contact us.",
    "الدفع غير متاح الآن": "Payment is unavailable right now", "طلبك محفوظ، وسنتواصل معك لإتمام الدفع.": "Your order is saved. We will contact you to complete the payment.",
    "تعذّر التحقق من الدفع": "Could not check the payment", "حاول مرة ثانية بعد قليل.": "Please try again shortly.",
    "تعذّر فتح صفحة الدفع.": "Could not open the payment page.", "لا يمكن دفع هذا الطلب الآن": "This order cannot be paid right now",
    "تواصل معنا عبر واتساب لإكماله.": "Message us on WhatsApp to complete it.", "تعذّر فتح صفحة الدفع. حاول بعد قليل.": "Could not open the payment page. Try again shortly.",
    "وضع اختبار الدفع مفعّل على هذا الجهاز": "Payment test mode is on for this device", "تم تفعيل وضع اختبار الدفع": "Payment test mode turned on",
    "تم إيقاف وضع اختبار الدفع": "Payment test mode turned off", "الطلبات من هذا المتصفح ستنتقل لصفحة الدفع.": "Orders from this browser will go to the payment page.",
    "الطلبات من هذا المتصفح لن تمر بالدفع.": "Orders from this browser will skip payment.", "إلى المتجر": "To the store",
    /* login */
    "الدخول": "Sign in", "الدخول بالحساب غير متاح حالياً. يمكنك إكمال طلبك من السلة.": "Account sign-in is not available right now. You can complete your order from the cart.",
    "إلى السلة": "Go to cart", "الدخول إلى قدّاح": "Sign in to Qadah", "سجّل دخولك لإتمام الطلب. بياناتك تُحفظ لتسهيل طلباتك القادمة.": "Sign in to check out. Your details are saved to make your next orders easier.",
    "البريد الإلكتروني": "Email", "سنرسل رمز الدخول إلى واتساب على هذا الرقم.": "We will send a sign-in code to WhatsApp on this number.",
    "سنرسل رمز الدخول إلى بريدك.": "We will send a sign-in code to your email.", "إرسال الرمز": "Send code", "أو": "or", "المتابعة مع Google": "Continue with Google",
    "بمتابعتك فأنت توافق على": "By continuing you agree to the", "أدخل الرمز": "Enter the code", "تأكيد": "Confirm", "إعادة إرسال الرمز": "Resend code",
    "أكمل بياناتك": "Complete your details", "نحفظها في حسابك، فلا تكتبها في كل طلب. تكتب بيانات المستلم فقط.": "We save them to your account, so you only enter the recipient's details on each order.",
    "نستخدمه للتواصل بخصوص طلبك.": "We use it to contact you about your order.", "حفظ ومتابعة": "Save and continue", "أنت مسجّل الدخول": "You are signed in",
    "متابعة": "Continue", "تعديل بياناتي": "Edit my details", "تسجيل الخروج": "Sign out", "جارٍ…": "Please wait…", "(بعد {n} ثانية)": "(in {n} seconds)",
    "اكتب رقماً عراقياً صحيحاً، مثل 0770 000 0000": "Enter a valid Iraqi number, like 0770 000 0000",
    "اكتب رقماً صحيحاً. للعراق 0770 000 0000، ولغيره ابدأ بمفتاح الدولة مثل +971": "Enter a valid number. Iraq: 0770 000 0000. Other countries: start with the code, e.g. +971",
    "رمز واتساب غير متاح لهذا الرقم. تأكد منه، أو ادخل بالبريد الإلكتروني أو Google.": "WhatsApp codes are not available for this number. Check it, or sign in with email or Google.",
    "من خارج العراق ابدأ بمفتاح الدولة، مثل +971": "Outside Iraq, start with your country code, e.g. +971",
    "نستخدمه للتواصل بخصوص طلبك. من خارج العراق ابدأ بمفتاح الدولة، مثل +971": "We use it to contact you about your order. Outside Iraq, start with your country code, e.g. +971",
    "أرسلنا رمزاً من 6 أرقام إلى واتساب على الرقم {x}.": "We sent a 6-digit code to WhatsApp on {x}.", "اكتب بريداً صحيحاً": "Enter a valid email",
    "أرسلنا رمزاً من 6 أرقام إلى {x}. افحص أيضاً مجلد الرسائل غير المهمة.": "We sent a 6-digit code to {x}. Check your spam folder too.",
    "فشل التحقق من أنك لست روبوتاً. أعد المحاولة.": "Robot check failed. Please try again.",
    "للإعادة اضغط رجوع، أكمل التحقق، ثم أرسل الرمز من جديد.": "To resend, tap Back, complete the check, then send the code again.",
    "اكتب الرمز المكوّن من 6 أرقام": "Enter the 6-digit code", "اكتب اسمك": "Enter your name",
    "طلبات كثيرة. انتظر دقيقة ثم حاول مرة ثانية.": "Too many requests. Wait a minute and try again.",
    "الرمز غير صحيح أو انتهت صلاحيته. اطلب رمزاً جديداً.": "The code is wrong or has expired. Request a new one.",
    "تأكد من الاسم ورقم الهاتف.": "Check the name and phone number.", "تعذّر الاتصال. تحقق من الإنترنت وحاول مرة ثانية.": "Could not connect. Check your internet and try again.",
    "هذه الطريقة غير متاحة حالياً.": "This method is not available right now.", "تعذّر إكمال العملية. حاول مرة ثانية.": "Could not complete the request. Please try again.",
    "أكمل خطوة التحقق أولاً ثم أعد المحاولة.": "Complete the verification step first, then try again."
  };

  function T(s, v) {
    var out = EN && Object.prototype.hasOwnProperty.call(D, s) ? D[s] : s;
    if (v) out = out.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? String(v[k]) : m; });
    return out;
  }
  function has(s) { return !!(s && String(s).trim()); }
  function name(o) { if (!o) return ""; return (EN && has(o.name_en)) ? o.name_en : (o.name_ar || o.name_en || ""); }
  function note(p) { return (EN && has(p.note_en)) ? p.note_en : p.note; }

  if (EN) {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }

  /* left/right rules that need mirroring in English */
  var css =
    ".lang-btn{display:inline-flex;align-items:center;justify-content:center;min-width:42px;height:34px;padding:0 10px;margin-inline-end:4px;border:1px solid currentColor;border-radius:999px;background:transparent;color:var(--navy,#01183a);font:700 13px/1 Tajawal,system-ui,sans-serif;cursor:pointer}" +
    ".masthead .lang-btn{color:inherit;margin-top:10px}" +
    "html[dir=ltr] .hero__pill{right:auto;left:20px}" +
    "html[dir=ltr] .hero__cta svg{transform:scaleX(-1)}" +
    "html[dir=ltr] .card__badge{right:auto;left:14px}" +
    "html[dir=ltr] .wish{left:auto;right:8px}" +
    "html[dir=ltr] .icon-btn .badge{left:auto;right:2px}" +
    "html[dir=ltr] .media__badge{right:auto;left:18px}" +
    "html[dir=ltr] .line .line-total{text-align:right}" +
    "html[dir=ltr] .buy .qty{flex-direction:row-reverse}" +
    "html[dir=ltr] .sheet>:not(.en-block){display:none}" +
    "html[dir=ltr] .sheet .en-block{margin-top:0}" +
    "html[dir=ltr] .masthead .doc-title .lat{display:none}" +
    "@media (max-width:560px){html[dir=ltr] .card__badge{left:10px}}" +
    "@media (max-width:760px){html[dir=ltr] .line .line-total{text-align:left}}" +
    "@media (max-width:420px){.head-actions .lang-btn{min-width:34px;padding:0 6px}}" +
    "@media (max-width:380px){.head-actions{gap:0}.head-actions .icon-btn{width:38px}.head-actions .lang-btn{min-width:32px;padding:0 5px;margin:0}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var SKIP = "script,style,.brand__ar,.brand .ar,.en-block,.lang-btn";
  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function translatePage() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var k = norm(t.nodeValue);
      if (!k || !Object.prototype.hasOwnProperty.call(D, k)) return;
      if (t.parentElement && t.parentElement.closest(SKIP)) return;
      var v = t.nodeValue;
      t.nodeValue = (/^\s/.test(v) ? " " : "") + D[k] + (/\s$/.test(v) ? " " : "");
    });
    ["aria-label", "placeholder", "title", "alt"].forEach(function (a) {
      Array.prototype.forEach.call(document.body.querySelectorAll("[" + a + "]"), function (el) {
        var k = norm(el.getAttribute(a));
        if (Object.prototype.hasOwnProperty.call(D, k)) el.setAttribute(a, D[k]);
      });
    });
    document.title = T(document.title);
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", T(m.getAttribute("content")));
    /* typed text may be Arabic or English: let each field follow what is written */
    Array.prototype.forEach.call(document.querySelectorAll("input[type=text],textarea"), function (el) { el.setAttribute("dir", "auto"); });
  }

  function addButton() {
    var box = document.querySelector(".head-actions") || document.querySelector(".masthead");
    if (!box || box.querySelector(".lang-btn")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "lang-btn";
    b.textContent = EN ? "عربي" : "EN";
    b.lang = EN ? "ar" : "en";
    b.setAttribute("aria-label", EN ? "التبديل إلى العربية" : "Switch to English");
    b.onclick = function () {
      var next = EN ? "ar" : "en";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      var u = new URL(location.href);
      u.searchParams.set("lang", next);
      location.replace(u.href);
    };
    if (box.classList.contains("head-actions")) box.insertBefore(b, box.firstChild); else box.appendChild(b);
  }

  /* called once, after the static markup and before the page scripts */
  function apply() { if (EN) translatePage(); addButton(); }

  window.T = T;
  window.QI18N = { lang: lang, en: EN, t: T, name: name, note: note, apply: apply };
})();
