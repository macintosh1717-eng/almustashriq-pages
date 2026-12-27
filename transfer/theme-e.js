/* المستشرق: نصوص بديلة (alt) لصور بنرات الصفحة الرئيسية — لتحسين الظهور في بحث الصور */
(function () {
  var ALT = {
    "a53e0211": "تجارب عملاء زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم قبل وبعد – نتائج حقيقية من شركة المستشرق",
    "75d91461": "تجارب عملاء زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم قبل وبعد – نتائج حقيقية من شركة المستشرق",
    "f4f01a1a": "تعهد شركة المستشرق لجميع عملائها بنتائج حقيقية – زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم",
    "bec03d7c": "زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم من شركة المستشرق – الحل الطبيعي لمشاكل الشعر للرجال والسيدات",
    "44e4bdc2": "زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم من شركة المستشرق – الحل الطبيعي لمشاكل الشعر للرجال والسيدات",
    "0d605476": "فريق عمل شركة المستشرق للتجارة – الوكيل الحصري لزيت الحشيش الأفغاني الأصلي ماركة خمس نجوم",
    "2c85c075": "فريق عمل شركة المستشرق للتجارة – الوكيل الحصري لزيت الحشيش الأفغاني الأصلي ماركة خمس نجوم"
  };
  function applyAlt() {
    try {
      document.querySelectorAll("img").forEach(function (img) {
        var pic = img.closest("picture");
        var s = (img.getAttribute("src") || "") + " " + (img.getAttribute("data-src") || "");
        if (pic) pic.querySelectorAll("source").forEach(function (x) { s += " " + (x.getAttribute("srcset") || "") + " " + (x.getAttribute("data-srcset") || ""); });
        for (var k in ALT) { if (s.indexOf(k) > -1) { img.setAttribute("alt", ALT[k]); break; } }
      });
    } catch (e) {}
  }
  applyAlt();
  document.addEventListener("DOMContentLoaded", applyAlt);
  window.addEventListener("load", applyAlt);
})();
/* المستشرق: بيانات منظمة (الشركة والمتجر وبيانات الشحن والإرجاع للمنتجات) */
(function () {
  function addOrgSchema() {
    if (document.getElementById("mst-org-schema")) return;
    var data = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["Organization", "Store"],
          "@id": "https://almostashre.com/#organization",
          "name": "شركة المستشرق للتجارة",
          "alternateName": ["المستشرق", "شركة المستشرق", "ALMUSTASHRIQ"],
          "url": "https://almostashre.com/",
          "logo": "https://cdn.files.salla.network/theme/1325780996/e27993fc-eb5e-45e6-9a68-a97e79e57fe7-standard.webp",
          "image": "https://cdn.salla.sa/store_avatar_NKvQg.jpeg",
          "description": "شركة المستشرق للتجارة الوكيل الحصري لزيت الحشيش الأفغاني الأصلي ماركة خمس نجوم منذ 1999، مع شحن مجاني لكل مناطق المملكة خلال 2 إلى 3 أيام.",
          "slogan": "إشراقة أمل حقيقية",
          "foundingDate": "1999",
          "telephone": "+966920015335",
          "email": "support@almostashre.com",
          "vatID": "301204387200003",
          "priceRange": "552 - 1345 SAR",
          "currenciesAccepted": "SAR, USD",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "منطقة الخمرة - المستودعات الكبرى",
            "addressLocality": "جدة",
            "addressRegion": "منطقة مكة المكرمة",
            "addressCountry": "SA"
          },
          "areaServed": ["SA", "AE", "KW", "QA", "BH", "OM", "IQ"],
          "knowsAbout": ["زيت الحشيش الأفغاني", "الزيت الأفغاني", "تساقط الشعر", "تكثيف الشعر", "تطويل الشعر", "العناية بفروة الرأس", "العناية باللحية"],
          "openingHoursSpecification": [{
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
            "opens": "10:00",
            "closes": "22:00"
          }],
          "contactPoint": [
            { "@type": "ContactPoint", "telephone": "+966920015335", "contactType": "customer service", "areaServed": "SA", "availableLanguage": ["ar"] },
            { "@type": "ContactPoint", "telephone": "+966569494943", "contactType": "sales", "areaServed": "SA", "availableLanguage": ["ar"] }
          ],
          "sameAs": [
            "https://www.instagram.com/almostshreq",
            "https://www.tiktok.com/@afghanioil.almustashriq",
            "https://www.youtube.com/@AL-MUSTASHRIQ",
            "https://x.com/ALmostashreg",
            "https://www.facebook.com/ALmostashrq1/",
            "https://www.snapchat.com/add/al-mustashriq",
            "https://t.me/AlmostashreqKSA"
          ]
        },
        {
          "@type": "WebSite",
          "@id": "https://almostashre.com/#website",
          "url": "https://almostashre.com/",
          "name": "شركة المستشرق",
          "inLanguage": "ar",
          "publisher": { "@id": "https://almostashre.com/#organization" }
        }
      ]
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "mst-org-schema";
    s.text = JSON.stringify(data);
    document.head.appendChild(s);
  }

  var SHIPPING = {
    "@type": "OfferShippingDetails",
    "shippingRate": { "@type": "MonetaryAmount", "value": 0, "currency": "SAR" },
    "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "SA" },
    "deliveryTime": {
      "@type": "ShippingDeliveryTime",
      "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
      "transitTime": { "@type": "QuantitativeValue", "minValue": 2, "maxValue": 3, "unitCode": "DAY" }
    }
  };
  var RETURNS = {
    "@type": "MerchantReturnPolicy",
    "applicableCountry": "SA",
    "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
    "merchantReturnDays": 7,
    "returnMethod": "https://schema.org/ReturnByMail",
    "returnFees": "https://schema.org/ReturnShippingFees",
    "merchantReturnLink": "https://almostashre.com/سياسة-الإرجاع-والاسترداد/page-1021169327"
  };

  function fixThemeSchema() {
    var nodes = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.id === "mst-org-schema") continue;
      var json;
      try { json = JSON.parse(el.textContent); } catch (e) { continue; }
      var changed = false;
      var list = json && json["@graph"] ? json["@graph"] : [json];
      for (var j = 0; j < list.length; j++) {
        var n = list[j];
        if (!n || typeof n !== "object") continue;
        if (n["@type"] === "Organization" && !n["@id"]) {
          n.name = "شركة المستشرق للتجارة";
          changed = true;
        }
        if (n["@type"] === "Product" && n.offers) {
          var offers = n.offers.length ? n.offers : [n.offers];
          for (var k = 0; k < offers.length; k++) {
            if (!offers[k].shippingDetails) { offers[k].shippingDetails = SHIPPING; changed = true; }
            if (!offers[k].hasMerchantReturnPolicy) { offers[k].hasMerchantReturnPolicy = RETURNS; changed = true; }
          }
        }
      }
      if (changed) el.textContent = JSON.stringify(json);
    }
  }

  function run() {
    try { addOrgSchema(); } catch (e) {}
    try { fixThemeSchema(); } catch (e) {}
  }
  run();
  document.addEventListener("DOMContentLoaded", run);
})();
/* المستشرق: عناصر الإقناع (شريط الأرقام، ينفع لحالتي، خط 90 يوم، زر الشراء الثابت للجوال) — 17 ديسمبر 2026 */
(function () {
  if (window.__mstConv) return;
  window.__mstConv = true;

  var GREEN = "#0e5b37";
  var GOLD = "#b8962e";
  var C1 = 357377429; // كورس شهر
  var C2 = 733461389; // كورس شهرين
  var C3 = 352040956; // كورس 3 شهور
  var COURSES = [C1, C2, C3];
  var URLS = {};
  URLS[C1] = "/الزيت-الافغاني-الاصلي-خمس-نجوم/p357377429";
  URLS[C2] = "/زيت-الحشيش-الافغاني-الأصلي-كورس-شهرين/p733461389";
  URLS[C3] = "/زيت-الحشيش-الافغاني-كورس-3-شهور/p352040956";
  var STORIES = "/تجارب-زيت-الحشيش-قبل-وبعد/page-1353525814";

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function addCss() {
    if (document.getElementById("mst-conv-css")) return;
    var css = ""
      + ".mst-strip{background:" + GREEN + ";color:#fff;text-align:center;padding:10px 14px;font-size:15px;line-height:1.6;font-weight:700;letter-spacing:0}"
      + ".mst-strip b{color:#f3d98b;font-weight:800}"
      + ".mst-strip .mst-dot{display:inline-block;margin:0 10px;color:#f3d98b}"
      + ".mst-sec{max-width:1180px;margin:34px auto;padding:0 16px;direction:rtl}"
      + ".mst-sec h2{font-size:26px;font-weight:800;color:" + GREEN + ";text-align:center;margin:0 0 6px}"
      + ".mst-sec .mst-sub{text-align:center;color:#5b6660;font-size:15px;margin:0 0 22px}"
      + ".mst-fit{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}"
      + ".mst-card{background:#f6f8f4;border:1px solid #e1e8df;border-radius:16px;padding:18px 16px;display:flex;flex-direction:column;gap:8px;position:relative}"
      + ".mst-card.mst-best{border:2px solid " + GOLD + ";background:#fffdf6}"
      + ".mst-card h3{font-size:18px;font-weight:800;color:#1d2a22;margin:0}"
      + ".mst-card p{font-size:14px;color:#56625b;margin:0;line-height:1.7;flex:1}"
      + ".mst-tag{align-self:flex-start;background:" + GREEN + ";color:#fff;border-radius:999px;padding:4px 12px;font-size:13px;font-weight:700}"
      + ".mst-card.mst-best .mst-tag{background:" + GOLD + "}"
      + ".mst-here{position:absolute;top:-11px;left:14px;background:" + GOLD + ";color:#fff;font-size:12px;font-weight:700;border-radius:999px;padding:2px 10px}"
      + ".mst-link{display:block;text-align:center;border:1.5px solid " + GREEN + ";color:" + GREEN + ";border-radius:10px;padding:9px 10px;font-weight:700;font-size:14px;text-decoration:none;margin-top:4px}"
      + ".mst-link:hover{background:" + GREEN + ";color:#fff}"
      + ".mst-note{text-align:center;color:#6b756f;font-size:13px;margin:16px 0 0}"
      + ".mst-tl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;position:relative}"
      + ".mst-tl:before{content:'';position:absolute;top:22px;right:8%;left:8%;height:3px;background:linear-gradient(90deg," + GOLD + "," + GREEN + ")}"
      + ".mst-step{position:relative;text-align:center;padding:0 4px}"
      + ".mst-num{width:44px;height:44px;border-radius:50%;background:" + GREEN + ";color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;font-weight:800;font-size:16px;position:relative;z-index:1;box-shadow:0 0 0 5px #fff}"
      + ".mst-step:last-child .mst-num{background:" + GOLD + "}"
      + ".mst-when{font-weight:800;color:" + GREEN + ";font-size:16px;margin:0 0 4px}"
      + ".mst-what{font-weight:700;color:#1d2a22;font-size:15px;margin:0 0 4px;line-height:1.6}"
      + ".mst-who{color:#6b756f;font-size:13px;margin:0;line-height:1.6}"
      + ".mst-cta{text-align:center;margin-top:18px}"
      + ".mst-cta a{color:" + GREEN + ";font-weight:800;text-decoration:underline;font-size:15px}"
      + "@media (max-width:1024px){.mst-fit{grid-template-columns:repeat(2,1fr)}}"
      + "@media (max-width:768px){"
      + ".mst-sec{margin:26px auto}.mst-sec h2{font-size:22px}"
      + ".mst-tl{grid-template-columns:1fr;gap:0}"
      + ".mst-tl:before{top:10px;bottom:10px;right:21px;left:auto;width:3px;height:auto;background:linear-gradient(180deg," + GOLD + "," + GREEN + ")}"
      + ".mst-step{display:grid;grid-template-columns:44px 1fr;column-gap:12px;text-align:right;padding:0 0 18px}"
      + ".mst-num{margin:0;grid-row:span 3}"
      + ".mst-strip{font-size:13.5px;padding:8px 10px}.mst-strip .mst-dot{margin:0 6px}"
      + "}"
      + "@media (max-width:480px){.mst-fit{grid-template-columns:1fr}}"
      + ".mst-bar{position:fixed;right:0;left:0;bottom:0;z-index:60;background:#fff;border-top:1px solid #e1e8df;box-shadow:0 -6px 18px rgba(0,0,0,.08);padding:8px 12px calc(8px + env(safe-area-inset-bottom));display:none;align-items:center;gap:10px;direction:rtl}"
      + ".mst-bar img{width:46px;height:46px;object-fit:contain;border-radius:8px;background:#f6f8f4;flex:none}"
      + ".mst-bar .mst-bt{flex:1;min-width:0;line-height:1.35}"
      + ".mst-bar .mst-bt strong{display:block;font-size:14px;color:#1d2a22;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
      + ".mst-bar .mst-bt span{font-size:13px;color:" + GREEN + ";font-weight:800}"
      + ".mst-bar .mst-bt s{color:#9aa39d;font-size:12px;margin-right:6px;font-weight:400}"
      + ".mst-bar button{flex:none;background:" + GREEN + ";color:#fff;border:0;border-radius:10px;padding:11px 16px;font-weight:800;font-size:14px;font-family:inherit;cursor:pointer}"
      + "@media (max-width:768px){"
      + "body.mst-bar-on .mst-bar{display:flex}"
      + "body.mst-bar-on{padding-bottom:72px}"
      + "body.mst-bar-on #cartat-livechat-root{bottom:84px !important}"
      + "body.mst-bar-on #kig-fb{bottom:160px !important}"
      + "body.mst-bar-on #kig-fv{bottom:72px !important}"
      + "}";
    var s = document.createElement("style");
    s.id = "mst-conv-css";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function pageSlug() {
    try { var p = salla.config.get("page"); if (p && p.slug) return p.slug; } catch (e) {}
    return document.body.classList.contains("index") ? "index" : "";
  }
  function productId() {
    var m = location.pathname.match(/\/p(\d+)\/?$/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function strip() {
    if (document.getElementById("mst-strip")) return;
    var main = document.querySelector("main");
    if (!main) return;
    var s = el("div", { id: "mst-strip", "class": "mst-strip", role: "note" },
      "<b>أكثر من 4 ملايين عميل</b> حول العالم <b>منذ 1999</b> وثقوا في شركة المستشرق وتشرفنا بخدمتهم والمتابعة معهم");
    main.insertBefore(s, main.firstChild);
  }

  function fitSection(current) {
    if (!document.getElementById("mst-fit2-css")) {
      var st = document.createElement("style");
      st.id = "mst-fit2-css";
      st.textContent = ".mst-fit{grid-template-columns:repeat(3,1fr)}"
        + ".mst-card .mst-for{font-size:13px;color:#56625b;margin:0;flex:none}"
        + ".mst-when2{align-self:flex-start;background:#eef6f0;color:#0e5b37;border-radius:8px;padding:3px 10px;font-size:13px;font-weight:800}"
        + ".mst-card.mst-best .mst-when2{background:#fbf3dc;color:#8a6d1c}"
        + ".mst-res{list-style:none;margin:2px 0 6px;padding:0;flex:1}"
        + ".mst-res li{position:relative;padding-right:22px;font-size:14px;line-height:1.8;color:#1d2a22;margin-bottom:4px}"
        + ".mst-res li:before{content:'✓';position:absolute;right:0;top:1px;color:#0e5b37;font-weight:800}"
        + ".mst-fit-note{margin:16px 0 0;background:#fffaf0;border:1.5px solid #e9d49a;border-radius:14px;padding:14px 16px;font-size:14.5px;line-height:1.9;color:#3c3320;text-align:right}"
        + ".mst-fit-note b{color:#8a6d1c}"
        + "@media (max-width:900px){.mst-fit{grid-template-columns:1fr}}";
      document.head.appendChild(st);
    }
    var items = [
      { c: "كورس شهر", id: C1, f: "الشعر الجاف والباهت والمتقصف", w: "نهاية الشهر الأول",
        r: ["إيقاف تساقط الشعر تماماً.", "إزالة القشرة والإفرازات الدهنية والبكتيرية.", "عمل المادة الفعالة على تحلل وإذابة وذبول الأكياس الدهنية الضارة المسببة للصلع الدهني في كثير من الحالات.", "تنعيم الشعر ومعالجة التقصف والتلف.", "زيادة الطول: 5 – 6 سم.", "زيادة الكثافة: 15 – 20%."] },
      { c: "كورس شهرين", id: C2, f: "التساقط المزعج", w: "نهاية الشهر الثاني (بالإضافة لمضاعفة نتائج الشهر الأول)",
        r: ["ترميم وإنبات بصيلات الشعر التي تكون في وضعية خمول وغير قابلة للنمو.", "إعادة إنبات الشعر وتغطية الفراغات تدريجياً وضبط تدفق هرمون (DHT).", "معالجة الشيب المبكر (معالجة تجمع بيروكسيد الهيدروجين) وتحول الشعر الأبيض إلى اللون البني من البصيلة الأم."] },
      { c: "كورس 3 شهور", id: C3, best: true, f: "الفراغات والخفة، والصلع الوراثي أو الهرموني", w: "نهاية الشهر الثالث (بالإضافة لمضاعفة نتائج الشهر الأول والثاني)",
        r: ["تغطية الفراغات بشكل كامل وتثبيت النتائج.", "ظهور كامل للشعر الجديد.", "مواصلة معالجة الشيب المبكر (معالجة تجمع بيروكسيد الهيدروجين) وتحول الشعر البني إلى الأسود من البصيلة الأم."] }
    ];
    var html = "<h2>ينفع لحالتي؟</h2><p class=\"mst-sub\">وش تلاحظ مع كل كورس، من تجارب عملائنا</p><div class=\"mst-fit\">";
    for (var i = 0; i < items.length; i++) {
      var it = items[i], li = "";
      for (var k = 0; k < it.r.length; k++) li += "<li>" + it.r[k] + "</li>";
      var here = current && current === it.id ? "<span class=\"mst-here\">هذا الكورس</span>" : "";
      html += "<div class=\"mst-card" + (it.best ? " mst-best" : "") + "\">" + here
        + "<h3>" + it.c + "</h3><p class=\"mst-for\">يناسب: " + it.f + "</p>"
        + "<span class=\"mst-when2\">" + it.w + "</span><ul class=\"mst-res\">" + li + "</ul>"
        + "<a class=\"mst-link\" href=\"" + URLS[it.id] + "\">اطلب " + it.c + "</a></div>";
    }
    html += "</div><div class=\"mst-fit-note\">⚠️ <b>ملاحظة هامة:</b> زيادة الطول والكثافة ونعومة الشعر تتضاعف بشكل شهري طوال فترة استخدامك زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم، وليس هناك حد متوقف في مضاعفة الطول والكثافة.</div>";
    return el("section", { id: "mst-fit", "class": "mst-sec", "aria-label": "ينفع لحالتي؟" }, html);
  }

  function timeline() {
    var steps = [
      { w: "الأسابيع الأولى", t: "نعومة ولمعان", s: "أول ما يلاحظه كثير من عملائنا" },
      { w: "نهاية الشهر الأول", t: "إيقاف تساقط الشعر تماماً", s: "وزيادة الطول 5 – 6 سم والكثافة 15 – 20%" },
      { w: "نهاية الشهر الثاني", t: "إنبات البصيلات الخاملة وتغطية الفراغات تدريجياً", s: "تجربة عميلة 43 سنة من أبها (صلع هرموني)" },
      { w: "نهاية الشهر الثالث", t: "تغطية الفراغات بشكل كامل وتثبيت النتائج", s: "تجربة عميل 38 سنة (صلع وراثي)" },
      { w: "مع الاستمرار", t: "الطول والكثافة تتضاعف شهرياً", s: "تجربة عميلة 26 سنة من جدة بعد 6 شهور" }
    ];
    var html = "<h2>وش يصير بشعرك خلال 90 يوم؟</h2><p class=\"mst-sub\">من تجارب عملائنا الفعلية مع كورس زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم</p><ol class=\"mst-tl\">";
    for (var i = 0; i < steps.length; i++) {
      html += "<li class=\"mst-step\"><span class=\"mst-num\">" + (i + 1) + "</span><p class=\"mst-when\">" + steps[i].w + "</p><p class=\"mst-what\">" + steps[i].t + "</p><p class=\"mst-who\">" + steps[i].s + "</p></li>";
    }
    html += "</ol><p class=\"mst-note\">النتيجة تختلف من شخص لآخر حسب حالة الشعر وسبب التساقط والالتزام بالكورس.</p>"
      + "<p class=\"mst-cta\"><a href=\"" + STORIES + "\">شوف تجارب العملاء بالصور قبل وبعد ←</a></p>";
    return el("section", { id: "mst-tl", "class": "mst-sec", "aria-label": "وش يصير بشعرك خلال 90 يوم" }, html);
  }

  function sections(slug, pid) {
    if (document.getElementById("mst-fit")) return;
    var anchor = null, before = false;
    if (slug === "index") {
      anchor = document.querySelector("main .fixed-products") || document.querySelector("main .s-block--fixed-banner");
    } else if (pid && COURSES.indexOf(pid) > -1) {
      anchor = document.querySelector(".product-more-info");
      before = true;
    }
    if (!anchor) return;
    var f = fitSection(slug === "index" ? 0 : pid);
    var t = null; /* الخط الزمني مخفي من كل الصفحات (2026-12-18)، ويرجع بـ: var t = timeline(); */
    if (before) {
      anchor.parentNode.insertBefore(f, anchor);
      if (t) anchor.parentNode.insertBefore(t, anchor);
    } else {
      if (t) anchor.parentNode.insertBefore(t, anchor.nextSibling);
      anchor.parentNode.insertBefore(f, anchor.nextSibling);
    }
  }

  function money(v) {
    try { return Number(v).toLocaleString("en-US") + " ر.س"; } catch (e) { return v + " ر.س"; }
  }

  function bar(slug, pid) {
    if (document.getElementById("mst-bar")) return;
    var p = location.pathname;
    if (pid || document.querySelector(".container--product-details")) return;
    if (/\/(cart|checkout|payment|profile|orders|order|wishlist|notifications|login|thank)/i.test(decodeURI(p))) return;
    var b = el("div", { id: "mst-bar", "class": "mst-bar" },
      "<img alt=\"زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم – كورس 3 شهور\" src=\"\" style=\"display:none\">"
      + "<div class=\"mst-bt\"><strong>كورس 3 شهور + هدية</strong><span id=\"mst-bar-price\">الأكثر طلباً</span></div>"
      + "<button type=\"button\" id=\"mst-bar-btn\">أضف للسلة</button>");
    document.body.appendChild(b);
    document.body.classList.add("mst-bar-on");
    var btn = document.getElementById("mst-bar-btn");
    btn.addEventListener("click", function () {
      btn.disabled = true;
      var go = function () { location.href = URLS[C3]; };
      try {
        salla.cart.addItem({ id: C3, quantity: 1 }).then(function () { btn.disabled = false; }, go);
      } catch (e) { go(); }
    });
    var show = function (d) {
      if (!d) return;
      var img = b.querySelector("img");
      if (d.image && d.image.url) { img.src = d.image.url; img.style.display = ""; }
      var pr = document.getElementById("mst-bar-price");
      if (d.price) pr.innerHTML = money(d.price) + (d.is_on_sale && d.regular_price > d.price ? "<s>" + money(d.regular_price) + "</s>" : "");
    };
    var key = "mst-c3";
    try { var c = JSON.parse(sessionStorage.getItem(key) || "null"); if (c) { show(c); return; } } catch (e) {}
    try {
      salla.product.getDetails(C3).then(function (r) {
        var d = r && r.data;
        if (!d) return;
        var keep = { price: d.price, regular_price: d.regular_price, is_on_sale: d.is_on_sale, image: d.image ? { url: d.image.url } : null };
        try { sessionStorage.setItem(key, JSON.stringify(keep)); } catch (e) {}
        show(keep);
      });
    } catch (e) {}
  }

  function run() {
    try { addCss(); } catch (e) {}
    var slug = pageSlug(), pid = productId();
    if (slug === "index") { try { strip(); } catch (e) {} }
    try { sections(slug, pid); } catch (e) {}
    try { bar(slug, pid); } catch (e) {}
  }

  function start() {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
  }
  if (window.salla && salla.onReady) {
    try { salla.onReady(start); } catch (e) { start(); }
  } else { start(); }
  setTimeout(start, 2500);
})();
/* المستشرق: رسالة «الفرق مو في السعر» تحت المنتجات في الصفحة الرئيسية بعرض البنر — 17 ديسمبر 2026 */
(function () {
  if (window.__mstValue) return;
  window.__mstValue = true;

  function css() {
    if (document.getElementById("mst-value-css")) return;
    var G = "#0e5b37", GD = "#b8962e";
    var c = ""
      + ".mst-val{margin:30px 0 6px;direction:rtl}"
      + ".mst-val-in{display:grid;grid-template-columns:1.3fr 1.2fr .8fr;gap:22px;align-items:stretch;background:linear-gradient(180deg,#fbf8ee 0%,#ffffff 80%);border:1px solid #eadfbf;border-radius:6px;padding:28px 30px;text-align:right;box-shadow:0 10px 30px rgba(14,91,55,.06)}"
      + ".mst-va{display:flex;flex-direction:column;justify-content:center}"
      + ".mst-val h2{font-size:30px;font-weight:800;color:" + G + ";margin:0 0 8px;line-height:1.4}"
      + ".mst-val .mst-lead{font-size:18px;font-weight:700;color:#1d2a22;line-height:1.9;margin:0 0 10px}"
      + ".mst-val .mst-good{color:" + G + ";background:#e3f1e8;border-radius:6px;padding:0 6px;white-space:nowrap}"
      + ".mst-val .mst-bad{color:#b42318;background:#fdecea;border-radius:6px;padding:0 6px;white-space:nowrap}"
      + ".mst-val .mst-body{font-size:15px;color:#3c4a42;line-height:2;margin:0}"
      + ".mst-val .mst-body b{color:" + G + "}"
      + ".mst-vb{display:flex;flex-direction:column;justify-content:center}"
      + ".mst-val h3{font-size:19px;font-weight:800;color:" + GD + ";margin:0 0 10px}"
      + ".mst-cmp{display:grid;grid-template-columns:1fr;gap:10px}"
      + ".mst-cmp-i{display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.85;color:#1d2a22}"
      + ".mst-cmp-x{background:#fdf3f2;border:1px solid #f3cfcb}"
      + ".mst-cmp-v{background:#eef6f0;border:1.5px solid #a9d3b8}"
      + ".mst-ic{flex:none;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:14px;margin-top:3px}"
      + ".mst-cmp-x .mst-ic{background:#d92d20}"
      + ".mst-cmp-v .mst-ic{background:" + G + "}"
      + ".mst-gold{background:" + G + ";border:2px solid " + GD + ";border-radius:14px;padding:20px 18px;color:#fff;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;text-align:center;height:100%}"
      + ".mst-gold svg{flex:none;width:56px;height:56px}"
      + ".mst-gold p{margin:0;font-size:15px;line-height:1.9}"
      + ".mst-gold .mst-gt{display:block;color:#f3d98b;font-size:19px;font-weight:800;margin-bottom:4px;line-height:1.6}"
      + ".mst-gold b{color:#f3d98b}"
      + "@media (max-width:1024px){"
      + ".mst-val-in{grid-template-columns:1fr 1fr}"
      + ".mst-va{grid-column:1/-1;text-align:center}"
      + "}"
      + "@media (max-width:768px){"
      + ".mst-val{margin:22px 0 4px}"
      + ".mst-val-in{grid-template-columns:1fr;gap:14px;padding:18px 14px}"
      + ".mst-val h2{font-size:22px;margin-bottom:4px}"
      + ".mst-val .mst-lead{font-size:15.5px;line-height:1.8;margin-bottom:6px}"
      + ".mst-val .mst-body{font-size:13.5px;line-height:1.85}"
      + ".mst-val h3{font-size:16px;text-align:center;margin-bottom:8px}"
      + ".mst-cmp{grid-template-columns:1fr 1fr;gap:8px}"
      + ".mst-cmp-i{flex-direction:column;align-items:center;text-align:center;gap:6px;padding:10px 8px;font-size:13px;line-height:1.75}"
      + ".mst-ic{margin-top:0;width:24px;height:24px;font-size:13px}"
      + ".mst-gold{flex-direction:row;text-align:right;padding:12px 14px;gap:12px;border-radius:12px}"
      + ".mst-gold svg{width:42px;height:42px}"
      + ".mst-gold p{font-size:13px;line-height:1.75}"
      + ".mst-gold .mst-gt{font-size:15px;margin-bottom:2px}"
      + "}";
    var s = document.createElement("style");
    s.id = "mst-value-css";
    s.textContent = c;
    document.head.appendChild(s);
  }

  function isHome() {
    try { var p = salla.config.get("page"); if (p && p.slug) return p.slug === "index"; } catch (e) {}
    return document.body.classList.contains("index");
  }

  var SHIELD = "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><path d=\"M32 4 8 13v17c0 15 10 26 24 30 14-4 24-15 24-30V13L32 4z\" fill=\"#b8962e\"/><path d=\"M32 9 13 16.5V30c0 12 8 21 19 24.6C43 51 51 42 51 30V16.5L32 9z\" fill=\"#f3d98b\"/><path d=\"m22 32 7 7 14-15\" fill=\"none\" stroke=\"#0e5b37\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";

  // تحت المنتجات مباشرة، وقبل قسم «ينفع لحالتي؟» إذا كان موجودًا
  function place(sec) {
    var products = document.querySelector("main .fixed-products");
    if (!products) return false;
    var fit = document.getElementById("mst-fit");
    if (fit && fit.parentNode === products.parentNode) {
      if (sec.nextElementSibling !== fit) fit.parentNode.insertBefore(sec, fit);
    } else if (products.nextElementSibling !== sec) {
      products.parentNode.insertBefore(sec, products.nextSibling);
    }
    return true;
  }

  function build() {
    if (!isHome()) return;
    var sec = document.getElementById("mst-value");
    if (sec) { place(sec); return; }
    if (!document.querySelector("main .fixed-products")) return;
    css();
    sec = document.createElement("section");
    sec.id = "mst-value";
    sec.className = "mst-val";
    sec.setAttribute("aria-label", "الفرق مو في السعر");
    sec.innerHTML = "<div class=\"container\"><div class=\"mst-val-in\">"
      + "<div class=\"mst-va\">"
      + "<h2>الفرق مو في السعر..</h2>"
      + "<p class=\"mst-lead\">الفرق بين إنك تشتري <span class=\"mst-good\">«نتيجة حقيقية»</span> مرة وحدة، أو تشتري <span class=\"mst-bad\">«تجارب رخيصة»</span> تدفع أضعافها بدون فايدة!</p>"
      + "<p class=\"mst-body\">في <b>شركة المستشرق منذ عام 1999م</b>، ما نبيع زيوت مخلوطة ولا تركيبات تجارية مؤقتة؛ إحنا <b>الوكيل الحصري</b> لزيت الحشيش الأفغاني الأصلي ماركة خمس نجوم، <b>الخام الصافي 100%</b> والمقطّر على البارد في بلد المنشأ (أفغانستان).</p>"
      + "</div>"
      + "<div class=\"mst-vb\"><h3>احسبها صح:</h3><div class=\"mst-cmp\">"
      + "<div class=\"mst-cmp-i mst-cmp-x\"><span class=\"mst-ic\">✕</span><span>الجلسات والعيادات والمنتجات المقلدة تكلّفك آلاف، ونتايجها مؤقتة أو تنتكس بمجرد ما توقفها.</span></div>"
      + "<div class=\"mst-cmp-i mst-cmp-v\"><span class=\"mst-ic\">✓</span><span>بينما زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم يشتغل على تنشيط وإحياء البصيلة من الجذور، ليمنحك طولاً وكثافة وثباتاً حقيقياً بإذن الله.</span></div>"
      + "</div></div>"
      + "<div class=\"mst-vc\"><div class=\"mst-gold\">" + SHIELD
      + "<p><span class=\"mst-gt\">وفوق هذا كله.. نشتري راحتك بضمان ذهبي</span>نضمن لك <b>الأصالة 100%</b>، وإذا ثبت إنه غير أصلي.. <b>نرجع لك كامل مبلغك فوراً!</b></p>"
      + "</div></div>"
      + "</div></div>";
    place(sec);
  }

  function start() {
    try {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
      else build();
    } catch (e) {}
  }
  if (window.salla && salla.onReady) { try { salla.onReady(start); } catch (e) { start(); } } else { start(); }
  setTimeout(start, 2600);
  window.addEventListener("load", start);
})();
/* المستشرق: واجهة أعلى الرئيسية (عهدنا لكم + المميزات + عرض شارك تجربتك ولك 500 ريال) — 18 ديسمبر 2026 */
(function () {
  if (window.__mstHero) return;
  window.__mstHero = true;

  var TERMS = "/شروط-عرض-شارك-تجربتك-ولك-500-ريال/page-1380505040";
  var C3 = "/زيت-الحشيش-الافغاني-كورس-3-شهور/p352040956";

  function css() {
    if (document.getElementById("mst-hero-css")) return;
    var G = "#0e5b37", GD = "#b8962e";
    var c = ""
      + ".mst-hero{margin:16px 0 10px;direction:rtl}"
      + ".mst-hero-in{display:grid;grid-template-columns:1.35fr 1fr;gap:26px;align-items:center;background:linear-gradient(180deg,#fbf8ee 0%,#ffffff 85%);border:1px solid #eadfbf;border-radius:6px;padding:30px 32px;box-shadow:0 10px 30px rgba(14,91,55,.06)}"
      + ".mst-hero h2{margin:0;color:" + G + ";font-size:34px;font-weight:800;line-height:1.45}"
      + ".mst-hero .mst-oath{display:block;color:" + GD + ";font-size:24px;font-weight:800;margin-top:4px}"
      + ".mst-ticks{list-style:none;margin:18px 0 20px;padding:0;display:flex;flex-wrap:wrap;gap:10px}"
      + ".mst-ticks li{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #dfe8e1;border-radius:999px;padding:7px 14px 7px 16px;font-size:15px;font-weight:700;color:#1d2a22}"
      + ".mst-ticks li:before{content:'✓';flex:none;width:22px;height:22px;border-radius:50%;background:" + G + ";color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px}"
      + ".mst-hero-cta{display:inline-block;background:" + G + ";color:#fff !important;border-radius:12px;padding:13px 30px;font-size:17px;font-weight:800;text-decoration:none}"
      + ".mst-hero-cta:hover{opacity:.92}"
      + ".mst-offer{background:" + G + ";border:2px solid " + GD + ";border-radius:16px;padding:22px 20px;color:#fff;text-align:center}"
      + ".mst-offer-t{margin:0 0 4px;font-size:17px;font-weight:700;line-height:1.8}"
      + ".mst-offer-v{display:block;color:#f3d98b;font-size:34px;font-weight:800;line-height:1.3;margin:2px 0 12px}"
      + ".mst-steps{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}"
      + ".mst-steps li{background:rgba(255,255,255,.08);border:1px solid rgba(243,217,139,.35);border-radius:12px;padding:10px 6px;font-size:13.5px;line-height:1.6}"
      + ".mst-steps b{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:" + GD + ";color:#fff;margin:0 auto 6px;font-size:14px}"
      + ".mst-offer a{color:#f3d98b;font-weight:700;font-size:14px;text-decoration:underline}"
      + "@media (max-width:1024px){.mst-hero-in{grid-template-columns:1fr;text-align:center}.mst-ticks{justify-content:center}}"
      + "@media (max-width:768px){"
      + ".mst-hero{margin:10px 0 6px}"
      + ".mst-hero-in{padding:20px 14px;gap:16px}"
      + ".mst-hero h2{font-size:23px;line-height:1.5}"
      + ".mst-hero .mst-oath{font-size:18px}"
      + ".mst-ticks{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 16px}"
      + ".mst-ticks li{font-size:13px;padding:7px 10px;border-radius:12px;justify-content:flex-start;text-align:right}"
      + ".mst-ticks li:before{width:20px;height:20px;font-size:12px}"
      + ".mst-hero-cta{display:block;padding:12px 16px;font-size:16px}"
      + ".mst-offer{padding:16px 12px}"
      + ".mst-offer-t{font-size:14.5px}"
      + ".mst-offer-v{font-size:28px;margin-bottom:10px}"
      + ".mst-steps li{font-size:12px;padding:8px 4px}"
      + "}";
    var s = document.createElement("style");
    s.id = "mst-hero-css";
    s.textContent = c;
    document.head.appendChild(s);
  }

  function isHome() {
    try { var p = salla.config.get("page"); if (p && p.slug) return p.slug === "index"; } catch (e) {}
    return document.body.classList.contains("index");
  }

  // الكمبيوتر: تحت شريط الأرقام وفوق البنرات. الجوال: بعد البنر الأول، عشان يظهر البنر بسرعة وما تنط الصفحة (27 ديسمبر 2026)
  function place(sec) {
    var main = document.querySelector("main");
    if (!main) return;
    var ban = window.matchMedia("(max-width:1023px)").matches && main.querySelector(".banners-slider--0");
    if (ban) {
      if (ban.nextElementSibling !== sec) ban.parentNode.insertBefore(sec, ban.nextSibling);
      return;
    }
    var strip = document.getElementById("mst-strip");
    if (strip && strip.parentNode === main) {
      if (strip.nextElementSibling !== sec) main.insertBefore(sec, strip.nextSibling);
    } else if (main.firstElementChild !== sec) {
      main.insertBefore(sec, main.firstChild);
    }
  }

  function build() {
    if (!isHome()) return;
    var sec = document.getElementById("mst-hero");
    if (sec) { place(sec); return; }
    if (!document.querySelector("main")) return;
    css();
    sec = document.createElement("section");
    sec.id = "mst-hero";
    sec.className = "mst-hero";
    sec.setAttribute("aria-label", "عهدنا لكم أمام الله");
    sec.innerHTML = "<div class=\"container\"><div class=\"mst-hero-in\">"
      + "<div>"
      + "<h2>شعرك بيوقف تساقط ويرجع طويل وكثيف<span class=\"mst-oath\">وهذا عهدنا لكم أمام الله</span></h2>"
      + "<ul class=\"mst-ticks\"><li>بدون مينوكسيديل</li><li>رائحة طبيعية غير مزعجة</li><li>منتج طبيعي وآمن</li><li>للنساء والرجال</li></ul>"
      + "<a class=\"mst-hero-cta\" id=\"mst-hero-cta\" href=\"" + C3 + "\">اختر كورسك ←</a>"
      + "</div>"
      + "<div class=\"mst-offer\">"
      + "<p class=\"mst-offer-t\">صوّر، استخدم 3 شهور، وشاركنا تجربتك…</p>"
      + "<span class=\"mst-offer-v\">ولك 500 ريال</span>"
      + "<ol class=\"mst-steps\"><li><b>1</b>صوّر شعرك قبل ما تبدأ</li><li><b>2</b>استخدم كورس 3 شهور</li><li><b>3</b>شاركنا تجربتك وخذ رصيد 500 ريال</li></ol>"
      + "<a href=\"" + TERMS + "\">اقرأ شروط العرض ←</a>"
      + "</div>"
      + "</div></div>";
    place(sec);
    var cta = document.getElementById("mst-hero-cta");
    if (cta) cta.addEventListener("click", function (e) {
      var p = document.querySelector("main .fixed-products");
      if (!p) return;
      e.preventDefault();
      window.scrollTo({ top: p.getBoundingClientRect().top + window.pageYOffset - 70, behavior: "smooth" });
    });
  }

  function start() {
    try {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
      else build();
    } catch (e) {}
  }
  if (window.salla && salla.onReady) { try { salla.onReady(start); } catch (e) { start(); } } else { start(); }
  setTimeout(start, 2600);
  window.addEventListener("load", start);
})();

/* المستشرق: صفحة الأسئلة الشائعة (2026-12-18) — تنسيق الأكورديون + بيانات FAQPage + رابط من قسم الأسئلة في الرئيسية */
(function __mstFaq() {
  var FAQ_URL = "/الأسئلة-الشائعة-عن-زيت-الحشيش-الأفغاني-الأصلي/page-1487465513";
  function run() {
    var w = document.querySelector(".mst-faq");
    if (w && !document.getElementById("mst-faq-css")) {
      var s = document.createElement("style");
      s.id = "mst-faq-css";
      s.textContent = ".mst-faq summary::-webkit-details-marker{display:none}"
        + ".mst-faq summary::marker{content:''}"
        + ".mst-faq .mst-faq-ic{transition:transform .2s ease}"
        + ".mst-faq details[open]>summary .mst-faq-ic{transform:rotate(45deg);background:#0e5b37 !important;color:#fff !important}"
        + ".mst-faq details[open]{border-color:#a9d3b8 !important;box-shadow:0 4px 14px rgba(14,91,55,.10) !important}"
        + ".mst-faq summary:hover .mst-faq-t{color:#0e5b37}"
        + "@media (max-width:640px){.mst-faq summary{font-size:15px !important;padding:11px 12px !important}.mst-faq .mst-faq-a{font-size:15px !important;padding:10px 12px 12px !important}}";
      document.head.appendChild(s);
    }
    if (w && !document.getElementById("mst-faq-ld")) {
      var items = [].slice.call(w.querySelectorAll("details")).map(function (d) {
        var q = d.querySelector(".mst-faq-t"), a = d.querySelector(".mst-faq-a");
        if (!q || !a) return null;
        return { "@type": "Question", "name": q.textContent.trim(),
          "acceptedAnswer": { "@type": "Answer", "text": a.textContent.replace(/\s+/g, " ").replace(/\s*←\s*/g, ". ").trim() } };
      }).filter(Boolean);
      if (items.length) {
        var ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.id = "mst-faq-ld";
        ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": items });
        document.head.appendChild(ld);
      }
    }
    var hf = document.querySelector("main .s-block--faq");
    if (hf && !document.getElementById("mst-faq-home-css")) {
      var hs = document.createElement("style");
      hs.id = "mst-faq-home-css";
      hs.textContent = "main .s-block--faq .faq__grid{display:none !important}"; /* الرئيسية: العنوان + زر كل الأسئلة فقط (2026-12-18) */
      document.head.appendChild(hs);
    }
    if (hf && !document.getElementById("mst-faq-more")) {
      var p = document.createElement("p");
      p.id = "mst-faq-more";
      p.style.cssText = "text-align:center;margin:14px 0 0";
      p.innerHTML = "<a href=\"" + FAQ_URL + "\" style=\"display:inline-block;background:#0e5b37;color:#fff;border-radius:999px;padding:8px 22px;font-weight:800;text-decoration:none\">شوف كل الأسئلة الشائعة (32 سؤال) ←</a>";
      (hf.querySelector(".container") || hf).appendChild(p);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  setTimeout(run, 1500);
})();

/* المستشرق: زر الواتساب العائم (كرتات) يفتح واتساب مباشرة بدون نافذة «كيف تفضل التواصل معنا؟» (2026-12-18، نسخة 2 للجوال)
   الرقم: 0569494943 (طلب الدكتور عبدالعزيز 20 ديسمبر 2026، وكان قبله 0564580580)
   الفكرة: رابط واتساب حقيقي <a> فوق زر كرتات بالضبط، وزر كرتات ما يستقبل اللمس. يشتغل على كل الجوالات بدون window.open */
(function __mstWaDirect() {
  var WA = "https://wa.me/966569494943?text=" + encodeURIComponent("السلام عليكم، عندي استفسار عن زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم");
  if (!document.getElementById("mst-wa-direct-css")) {
    var st = document.createElement("style");
    st.id = "mst-wa-direct-css";
    st.textContent = "#cartat-livechat-root .cartat-lc-panel{display:none !important}"
      + "#cartat-livechat-root .cartat-lc-launcher{pointer-events:none !important}"
      + "#mst-wa-hit{position:fixed;z-index:2147483647;display:none;border-radius:50%;background:transparent;-webkit-tap-highlight-color:transparent}";
    (document.head || document.documentElement).appendChild(st);
  }
  function hitEl() {
    var a = document.getElementById("mst-wa-hit");
    if (!a && document.body) {
      a = document.createElement("a");
      a.id = "mst-wa-hit";
      a.href = WA;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", "تواصل معنا عبر واتساب");
      document.body.appendChild(a);
    }
    return a;
  }
  function sync() {
    var a = hitEl();
    if (!a) return;
    var root = document.getElementById("cartat-livechat-root");
    var p = root && root.querySelector(".cartat-lc-panel.is-open");
    if (p) { var c = p.querySelector(".cartat-lc-close"); if (c) c.click(); }
    var l = root && root.querySelector(".cartat-lc-launcher");
    var r = l && l.getBoundingClientRect();
    if (!r || !r.width || getComputedStyle(l).visibility === "hidden") { a.style.display = "none"; return; }
    a.style.display = "block";
    a.style.left = r.left + "px";
    a.style.top = r.top + "px";
    a.style.width = r.width + "px";
    a.style.height = r.height + "px";
    if (l.getAttribute("tabindex") !== "-1") { l.setAttribute("tabindex", "-1"); l.setAttribute("aria-hidden", "true"); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync); else sync();
  setInterval(sync, 400);
  addEventListener("resize", sync);
  addEventListener("scroll", sync, { passive: true });
})();
/* المستشرق: عنوان H1 للصفحة الرئيسية باسم الزيت بدل اسم المتجر فقط (26 ديسمبر 2026) — للرجوع: احذف هذا الجزء */
(function __mstHomeH1() {
  var T = "الزيت الأفغاني الأصلي: زيت الحشيش الأفغاني ماركة خمس نجوم | شركة المستشرق";
  function run() {
    try {
      if (!document.body || !document.body.classList.contains("index")) return;
      var h = document.querySelector("header h1.sr-only");
      if (h && h.textContent !== T) h.textContent = T;
    } catch (e) {}
  }
  run();
  document.addEventListener("DOMContentLoaded", run);
})();
/* المستشرق: نواة السيو (27 ديسمبر 2026) — منع فهرسة السلة، تنظيف العناوين، روابط القائمة المباشرة، بيانات المقالات المنظمة. للرجوع: احذف هذا الجزء كامل */
(function __mstSeoCore() {
  if (window.__mstSeoCoreOn) return;
  window.__mstSeoCoreOn = true;
  var D = document, O = "https://almostashre.com", path = location.pathname;
  try { path = decodeURIComponent(path); } catch (e) {}
  var art = (path.match(/^\/(?:ar\/)?blog\/.*a-(\d+)\/?$/) || [])[1];

  function txt(n) { return n ? n.textContent.replace(/\s+/g, " ").trim() : ""; }
  function lds() { return [].slice.call(D.querySelectorAll('script[type="application/ld+json"]')); }
  function parse(s) { try { return JSON.parse(s.textContent); } catch (e) { return null; } }

  /* 1) السلة والدخول والبحث، وصفحات الوسوم والكاتب و«أحدث المنتجات» (كانت تنافس الرئيسية والمقالات بمحتوى مكرر) */
  if (/^\/(?:ar\/)?(?:(?:cart|checkout|login|search|customer|profile|orders|wishlist|notifications|thank-you|tags|latest-products)(?:\/|$)|blog\/(?:author\/|.*\/tag-\d)|[^\/]+\/tag-\d)/.test(path) && !D.querySelector('meta[name="robots"]')) {
    var r = D.createElement("meta");
    r.name = "robots";
    r.content = "noindex, follow";
    D.head.appendChild(r);
  }

  /* 2) عنوان الصفحة: اسمها ثم المستشرق، بدل ما يلصق عنوان الرئيسية كامل */
  function title() {
    if (/^\/(?:ar\/)?testimonials\/?$/.test(path)) { D.title = "آراء عملاء الزيت الأفغاني وزيت الحشيش الأصلي | المستشرق"; return; }
    lds().some(function (s) {
      var j = parse(s);
      if (!j || j["@type"] !== "WebPage" || !j.name || D.title.indexOf(j.name + " - ") !== 0) return false;
      D.title = j.name + (j.name.length <= 52 && j.name.indexOf("المستشرق") < 0 ? " | المستشرق" : "");
      return true;
    });
  }

  /* 3) روابط القائمة: الرابط النهائي مباشرة بدل التحويل */
  function links() {
    var map = {}, m;
    D.querySelectorAll('footer a[href*="/page-"]').forEach(function (a) { m = a.getAttribute("href").match(/\/page-(\d+)$/); if (m) map[m[1]] = a.getAttribute("href"); });
    D.querySelectorAll('a[href*="/redirect/pages/"]').forEach(function (a) { m = a.getAttribute("href").match(/\/redirect\/pages\/(\d+)/); if (m && map[m[1]]) a.setAttribute("href", map[m[1]]); });
  }

  /* تاريخ المقال المكتوب تحت عنوانه (وسم store:published_time تاريخ المتجر وليس المقال) */
  function date(box) {
    var M = ["يناير", "فبراير", "مارس", "ابريل", "مايو", "يونيو", "يوليو", "اغسطس", "سبتمبر", "اكتوبر", "نوفمبر", "ديسمبر"];
    var x = txt(box.querySelector(".sicon-calendar-date + span")).replace(/[أإآ]/g, "ا").match(/(\d{1,2})\s+(\S+)\s+(\d{4})/), i = x ? M.indexOf(x[2]) + 1 : 0;
    return i ? x[3] + "-" + ("0" + i).slice(-2) + "-" + ("0" + x[1]).slice(-2) : "";
  }

  /* مقالات انكتبت من جديد يوم 27 ديسمبر 2026 */
  var MOD = { d: "2026-12-27", ids: "494326332 1394085189 1720318236 69630934 967361729 744479236 1007107996 1380836653 1754070805 1390505934 1838850704 156033170 1272726056 1063764369 1635120604 1345689395 1660118726" };

  /* الأسئلة الشائعة المكتوبة في الصفحة نفسها: عنوان H2 فيه «أسئلة» وتحته H3 وجوابه */
  function faq(root) {
    var qs = [];
    root.querySelectorAll("h2").forEach(function (h2) {
      if (!/أسئلة|الأسئلة/.test(h2.textContent)) return;
      for (var n = h2.nextElementSibling, q = null; n && n.tagName !== "H2"; n = n.nextElementSibling) {
        if (n.tagName === "H3") { q = { "@type": "Question", "name": txt(n), "acceptedAnswer": { "@type": "Answer", "text": "" } }; qs.push(q); }
        else if (q && /^(P|UL|OL)$/.test(n.tagName)) q.acceptedAnswer.text = (q.acceptedAnswer.text + " " + txt(n)).trim();
      }
    });
    return qs.filter(function (q) { return q.name && q.acceptedAnswer.text; });
  }

  /* 4) المقالات: BlogPosting + FAQPage من الأسئلة المكتوبة في المقال نفسه */
  function article() {
    if (!art || D.getElementById("mst-article-ld")) return;
    var box = D.querySelector(".main-content.blog-category"), h = box && box.querySelector("h1"), body = box && box.querySelector("article");
    if (!h || !body) return;
    var c = D.querySelector('link[rel="canonical"]'), url = c ? c.href : location.href;
    var d = D.querySelector('meta[name="description"]'), t = date(box);
    var im = [].filter.call(box.children, function (n) { return n.tagName === "IMG"; })[0] || body.querySelector("img");
    var org = { "@type": "Organization", "@id": O + "/#organization", "name": "شركة المستشرق للتجارة", "url": O + "/" };
    var post = { "@type": "BlogPosting", "@id": url + "#article", "mainEntityOfPage": url, "headline": txt(h).slice(0, 110), "inLanguage": "ar", "author": org, "publisher": org };
    if (d) post.description = d.content;
    if (t) post.datePublished = t;
    if (im) post.image = [im.currentSrc || im.src || im.getAttribute("data-src")];
    if (MOD.ids.indexOf(art) >= 0) post.dateModified = MOD.d;
    var g = [post], qs = faq(body);
    if (qs.length > 1) g.push({ "@type": "FAQPage", "@id": url + "#faq", "mainEntity": qs });
    var s = D.createElement("script");
    s.type = "application/ld+json";
    s.id = "mst-article-ld";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": g });
    D.head.appendChild(s);
  }

  /* 5) مسار التنقل في المقالات: الرئيسية > المدونة > المقال */
  function crumbs() {
    if (!art) return;
    lds().forEach(function (s) {
      var j = parse(s), l = j && j["@type"] === "BreadcrumbList" && j.itemListElement;
      if (!l || l.length !== 2 || l[1].item) return;
      l[1].item = O + "/blog";
      l.push({ "@type": "ListItem", "position": 3, "name": txt(D.querySelector(".main-content.blog-category h1")) });
      s.textContent = JSON.stringify(j);
    });
  }

  /* 6) الصفحات التعريفية اللي فيها أسئلة شائعة (صفحة الأسئلة الرئيسية لها بياناتها الخاصة) */
  function pageFaq() {
    var m = path.match(/\/page-(\d+)\/?$/), box = m && m[1] !== "1487465513" && D.querySelector(".content--single-page");
    if (!box || D.getElementById("mst-page-faq") || lds().some(function (s) { return s.textContent.indexOf("FAQPage") >= 0; })) return;
    var qs = faq(box);
    if (qs.length < 2) return;
    var s = D.createElement("script");
    s.type = "application/ld+json";
    s.id = "mst-page-faq";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "ar", "mainEntity": qs });
    D.head.appendChild(s);
  }

  function run() { [title, links, article, crumbs, pageFaq].forEach(function (f) { try { f(); } catch (e) {} }); }
  run();
  D.addEventListener("DOMContentLoaded", run);
  window.addEventListener("load", run);
  setTimeout(run, 1500);
  setTimeout(run, 4000);
})();
/* المستشرق: تحسينات تجربة الاستخدام (27 ديسمبر 2026) — آراء العملاء بنصوصها، روابط الشريط العلوي، تقسيم روابط أسفل الصفحة، صندوق الكورسات في المقالات. للرجوع: احذف هذا الجزء كامل */
(function __mstUxCore() {
  if (window.__mstUxCoreOn) return;
  window.__mstUxCoreOn = true;
  var D = document, O = "https://almostashre.com", B = O + "/blog/", path = location.pathname;
  try { path = decodeURIComponent(path); } catch (e) {}
  function el(t, a, h) { var n = D.createElement(t); for (var k in a || {}) n.setAttribute(k, a[k]); if (h) n.innerHTML = h; return n; }

  /* 1) آراء العملاء في الرئيسية: سلة تعرض تقييمات نجوم بدون نص، فنعرض تقييمات حقيقية مكتوبة من صفحة /testimonials بنفس كلام العميل */
  var RV = [
    ["لميس عبدالله", "ماشاءالله تبارك .. منتج عليه الكلام ماشاءالله انصحكم فيه كنت اعاني من شعر خفيف وتساقط كثير .. والحمدلله بدا يخف مع الاستمرارية بدا يكثف الشعر وبدأ يطول مع ان شعري بطيء مايطول بالصلاه على النبي .انصحكم فيه لكن له وقته ..", "female"],
    ["ابتسام القحطاني", "المتتج يستحق وجداا ولكن الصبر استمرو إلى 3 اشهر النتيجه بتكون مرضيييه وجدددا الحمدلله", "female"],
    ["اسماعيل الصميلي", "زيت موثوق فيه واكثر من رائع", "male"],
    ["Najwa Murad", "صدق وامانه وتجاوب ما بعد البيع", "female"],
    ["امل العنزي", "تجربه حيل حلوه ولا ندم ان شاء الله", "female"]
  ];
  function reviews() {
    var box = D.querySelector(".s-block--testimonials");
    if (!box) return;
    var i = 0;
    box.querySelectorAll(".testimonials__review-card").forEach(function (c) {
      var p = c.querySelector(".testimonials__text"), n = c.querySelector(".testimonials__review-author-name"), im = c.querySelector("img");
      if (!p || !n || p.textContent.trim() || c.__mst) return;
      var r = RV[i++ % RV.length];
      c.__mst = 1;
      p.textContent = r[1];
      n.textContent = r[0];
      if (im) { im.alt = r[0]; ["src", "data-src"].forEach(function (a) { var v = im.getAttribute(a); if (v) im.setAttribute(a, v.replace(/avatar_(fe)?male/, "avatar_" + r[2])); }); }
    });
    if (i && !D.getElementById("mst-rv-all")) {
      box.appendChild(el("p", { id: "mst-rv-all", style: "text-align:center;margin:18px 0 0;position:relative" }, '<a href="' + O + '/testimonials" style="color:#0e5b37;font-weight:800;text-decoration:underline">شوف كل تقييمات العملاء</a>'));
    }
  }

  /* 2) الشريط العلوي: كان يكرر روابط القائمة الرئيسية بأسماء مقصوصة، فصار يودي لأكثر أسئلة قبل الشراء */
  function topbar() {
    var T = [[/\/blog\/?$/, B + "سعر-الزيت-الأفغاني-الأصلي-في-السعودية/a-1838850704", "كم سعر الزيت الأفغاني الأصلي؟"], [/page-1353525814$/, O + "/كيف-اعرف-زيت-الحشيش-الأصلي/page-1129620355", "كيف تعرف زيت الحشيش الأصلي"], [/page-1445338298$/, B + "زيت-الحشيش-الأفغاني-الأصلي/a-1394085189", "أين يباع الزيت الأفغاني الأصلي؟"]];
    D.querySelectorAll(".top-navbar a[href]").forEach(function (a) {
      T.forEach(function (t) { if (t[0].test(a.getAttribute("href")) && a.textContent.trim() && !a.__mst) { a.__mst = 1; a.href = t[1]; a.textContent = t[2]; a.title = t[2]; } });
    });
  }

  /* 3) أسفل الصفحة: 24 رابط في عمود واحد طويل → 4 أقسام (تنفتح بالضغط في الجوال) + روابط مقالات مشاكل الشعر */
  var G = [
    ["الزيت الأفغاني", [["page-1793816586", "زيت الحشيش: التعريف والفوائد"], ["page-1129620355", "كيف تعرف زيت الحشيش الأصلي"], ["a:سعر-الزيت-الأفغاني-الأصلي-في-السعودية/a-1838850704", "سعر الزيت الأفغاني الأصلي"], ["a:زيت-الحشيش-الأفغاني-الأصلي/a-1394085189", "أين يباع الزيت الأفغاني"], ["a:زيت-الحشيش/a-1754070805", "مكونات الزيت الأفغاني"], ["page-1003121202", "تاريخ زيت الحشيش الأفغاني"], ["page-1408546687", "حكم استخدام زيت الحشيش"], ["page-1992329548", "ليش زيت المستشرق؟"], ["page-1487465513", "الأسئلة الشائعة"]]],
    ["طريقة الاستخدام", [["page-1445338298", "طريقة استخدام زيت الحشيش للشعر"], ["a:كيفية-استخدام-زيت-الحشيش-للشعر/a-69630934", "كم ساعة يترك على الشعر؟"], ["a:afghan-hair-oil-real-results-almostashreq/a-1063764369", "متى يظهر مفعول الزيت؟"], ["page-1984648845", "زيت للذقن والشارب"], ["page-311080782", "الزيت للحامل والمرضع"], ["page-752460894", "الزيت مع المينوكسيديل"], ["page-646794779", "احتياطات السلامة"], ["page-1353525814", "تجارب قبل وبعد بالصور"]]],
    ["مشاكل الشعر", [["page-51752071", "زيت لتساقط الشعر"], ["page-175238042", "زيت لتكثيف الشعر الخفيف"], ["a:أفضل-زيت-للشعر/a-1132352844", "أفضل زيت للشعر حسب مشكلتك"], ["a:علاج-الصلع-الوراثي/a-2013456704", "الصلع الوراثي والفراغات"], ["a:الثعلبة-أسبابها-وعلاجها/a-774228551", "الثعلبة"], ["a:تطويل-الشعر/a-1441728577", "تطويل الشعر"], ["a:علاج-قشرة-الشعر/a-1549314886", "علاج قشرة الشعر"], ["a:زيت-شعر-للأطفال/a-1905342019", "زيت شعر للأطفال"], ["blog", "كل نصائح العناية بالشعر"]]],
    ["شركة المستشرق", [["page-133605346", "تاريخ شركة المستشرق"], ["page-1538476803", "أرقام وكلاء المستشرق"], ["page-1438314681", "ضمان الجودة والأصالة"], ["page-643443844", "العهد بيننا وبين عملائنا"], ["page-1678296490", "مبادرة دعم مرضى السرطان"], ["page-320674734", "توصيل مجاني لكل مدن السعودية"], ["page-1380505040", "شارك تجربتك ولك 500 ريال"], ["page-1113645307", "الخصوصية والشروط والأحكام"], ["page-1021169327", "الإرجاع والاسترداد"]]]
  ];
  function footer() {
    var ul = D.querySelector(".store-footer .store-links-items"), menu = ul && ul.closest(".store-footer__menu");
    if (!menu || D.getElementById("mst-foot") || ul.querySelectorAll("a").length < 15) return;
    var have = {}, wide = window.matchMedia("(min-width:1024px)").matches, last, wrap = el("div", { id: "mst-foot" });
    ul.querySelectorAll("a").forEach(function (a) { var m = (a.getAttribute("href") || "").match(/(page-\d+)$|\/(blog)\/?$/); if (m) have[m[1] || m[2]] = a; });
    G.forEach(function (g) {
      var d = el("details", wide ? { open: "" } : {}), l = el("ul");
      d.appendChild(el("summary", {}, g[0]));
      g[1].forEach(function (x) {
        var a = have[x[0]], li = el("li");
        if (a) { delete have[x[0]]; a.className = ""; } else if (x[0].indexOf("a:") === 0) a = el("a", { href: B + x[0].slice(2) }); else return;
        a.textContent = x[1];
        li.appendChild(a);
        l.appendChild(li);
      });
      d.appendChild(l);
      wrap.appendChild(d);
      last = l;
    });
    Object.keys(have).forEach(function (k) { var li = el("li"); have[k].className = ""; li.appendChild(have[k]); last.appendChild(li); });
    menu.classList.add("mst-foot-on");
    menu.innerHTML = "";
    menu.appendChild(wrap);
  }

  /* 4) نهاية كل مقال: صندوق الكورسات (ما يظهر في مقال القمل لأن علاجه من الصيدلية) */
  function cta() {
    var m = path.match(/^\/(?:ar\/)?blog\/.*a-(\d+)\/?$/), body = m && D.querySelector(".main-content.blog-category article");
    if (!body || m[1] === "1660118726" || D.getElementById("mst-cta")) return;
    body.parentNode.insertBefore(el("aside", { id: "mst-cta" }, '<b>ابدأ العناية بشعرك مع زيت الحشيش الأفغاني الأصلي ماركة خمس نجوم</b><span>كورس 3 شهور معه هدية: عبوتين شامبو وفرشاة من الخيزران الطبيعي. وشحن مجاني لكل مناطق المملكة.</span><p><a class="mst-b1" href="' + O + '/زيت-الحشيش-الأفغاني-الأصلي-ماركة-خمس-نجوم/c560975134">اختر كورسك</a><a class="mst-b2" href="https://wa.me/966569494943" target="_blank" rel="noopener">استشارة مجانية واتساب</a></p>'), body.nextSibling);
  }

  /* 5) أسماء واضحة للروابط اللي بدون نص (قارئ الشاشة وقوقل) */
  function names() {
    D.querySelectorAll("a.kig-pl:not([aria-label])").forEach(function (a) { a.setAttribute("aria-label", "منشور المستشرق على إنستقرام"); });
    D.querySelectorAll('a[aria-label="Banner fixed banner"]').forEach(function (a) { a.setAttribute("aria-label", "تاريخ شركة المستشرق"); });
    D.querySelectorAll('.store-footer a[href*="t.me/"]').forEach(function (a) { [].forEach.call(a.querySelectorAll("*"), function (n) { if (!n.children.length && /t\.me\//.test(n.textContent)) n.textContent = "تيليجرام المستشرق"; }); });
  }

  /* 6) السلة: سطر طمأنة تحت المنتجات، وتنبيه بالكورس الأوفر محسوب من أسعار المتجر وقتها (سعر العبوة) */
  var TOP = 352040956, BOT = { 357377429: 1, 733461389: 2, 352040956: 3 };
  function cart() {
    if (!D.body.classList.contains("cart")) return;
    var it = D.querySelector(".main-content .cart-item"), fm = it && it.closest("form"), box = D.getElementById("mst-cart");
    if (!fm) { if (box) box.remove(); return; }
    if (box) return;
    while (fm.nextElementSibling && fm.nextElementSibling.tagName === "FORM") fm = fm.nextElementSibling;
    var tick = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#0e5b37" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    fm.insertAdjacentElement("afterend", el("div", { id: "mst-cart" }, '<div id="mst-deal" hidden></div><ul>' + ["شحن مجاني لكل مناطق المملكة", "قسّمها على 4 دفعات عبر تابي أو تمارا", "الأصلي من الوكيل الحصري منذ 1999", "دفع آمن: مدى وApple Pay والبطاقات"].map(function (t) { return "<li>" + tick + "<span>" + t + "</span></li>"; }).join("") + "</ul>"));
    deal();
    try { salla.event.cart.onUpdated(deal); } catch (e) {}
  }
  function deal() {
    var n = D.getElementById("mst-deal");
    if (!n || !window.salla || !salla.cart || !salla.product) return;
    salla.cart.details().then(function (r) {
      var L = ((r.data.cart || {}).items || []).filter(function (i) { return BOT[i.product_id]; }), b = 0, sum = 0;
      L.forEach(function (i) { b += BOT[i.product_id] * i.quantity; sum += Number(i.total) || 0; });
      if (!b || !sum || L.some(function (i) { return i.product_id == TOP; })) { n.hidden = true; return; }
      return salla.product.getDetails(TOP).then(function (p) {
        p = p.data;
        var one = Math.round(p.price / 3), now = Math.round(sum / b);
        if (!p.is_available || !(one < now)) { n.hidden = true; return; }
        n.innerHTML = '<p><b>كورس 3 شهور أوفر لك</b><span>العبوة تطلع بـ ' + salla.money(one) + " بدل " + salla.money(now) + '، ومعه هدية: عبوتين شامبو وفرشاة من الخيزران</span></p><a href="' + O + "/-/p" + TOP + '">شوف كورس 3 شهور</a>';
        n.hidden = false;
      });
    }).catch(function () { n.hidden = true; });
  }

  /* 7) عناوين فاضية داخل وصف المنتج (كانت 4 في كورس شهر) */
  function blanks() {
    D.querySelectorAll("#more-content h1,#more-content h2,#more-content h3,#more-content h4").forEach(function (h) { if (!h.textContent.trim() && !h.querySelector("img,iframe,video")) h.remove(); });
  }

  function run() { [reviews, topbar, footer, cta, names, cart, blanks].forEach(function (f) { try { f(); } catch (e) {} }); }
  run();
  D.addEventListener("DOMContentLoaded", run);
  window.addEventListener("load", run);
  setTimeout(run, 1500);
  setTimeout(run, 4000);
})();
