import { getSupabaseConfig } from './supabaseClient.js';

const root = document.getElementById('root');

const features = [
  ['تكامل سهل', 'اربط حسابات واتساب والمنصات خلال دقائق وابدأ استقبال المحادثات من مكان واحد.', '⌘', 'blue'],
  ['إرسال جماعية', 'أنشئ حملات ورسائل مجدولة لعملائك مع متابعة حالة الإرسال لكل محادثة.', '✉', 'green'],
  ['فريق خدمة متكامل', 'وزع المحادثات على فريقك وراقب الأداء والردود بدون تعقيد أو تنقل بين الأدوات.', '👥', 'yellow'],
  ['خيارات استقبال', 'استقبل الطلبات والاستفسارات والردود التلقائية من لوحة واحدة سهلة الاستخدام.', '☰', 'purple']
];

const products = [
  ['ربط المتاجر والتطبيقات', '☏'],
  ['رسائل واتساب جماعية', '▦'],
  ['خدمة العملاء', '☎'],
  ['التنبيهات الفورية والردود الآلية', '⚡'],
  ['التسويق عبر البريد الإلكتروني', '✉']
];

const steps = [
  ['ابدأ حسابك', 'سجل حسابك في راسل بوت بخطوات بسيطة وابدأ التجربة مباشرة.'],
  ['اربط قناة التواصل', 'أضف حساب واتساب التجاري أو قنوات البيع الخاصة بك من لوحة التحكم.'],
  ['أطلق حملاتك', 'تابع المحادثات والرسائل الجماعية والردود الآلية من مكان واحد.']
];

const prices = [
  ['الانطلاقة', '$ 29.00', ['1000 رسالة', '5 مستخدمين', 'ربط قناة واحدة', '500 جهة اتصال', '3 أتمتات']],
  ['البرو', '$ 49.00', ['5000 رسالة', '10 مستخدمين', 'قناتان للتواصل', 'قوائم عملاء', 'دعم أولوية'], true],
  ['البزنس', '$ 69.00', ['رسائل متقدمة', 'فريق كامل', 'تقارير تفصيلية', 'حملات مجدولة', 'تكاملات متجر']],
  ['بزنس مخصص', '$ 89.00', ['خطة حسب الحجم', 'مدير حساب', 'أدوار وصلاحيات', 'تكاملات خاصة', 'دعم مخصص']],
  ['البزنس سنوي', '$ 540.00', ['خصم سنوي', '100000 رسالة', 'مستخدمون إضافيون', 'تقارير شهرية', 'دعم سريع']],
  ['برو - سنوي', '$ 380.00', ['باقة سنوية', '50000 رسالة', 'حملات متقدمة', 'جهات اتصال كثيرة', 'أتمتة ذكية']]
];

const testimonials = [
  ['ماهر', 'منصة واحدة رتبت لنا محادثات العملاء وساعدت الفريق يرد بسرعة أعلى.'],
  ['أحمد - متجر إلكتروني', 'أطلقنا رسائل ترويجية ومتابعة الطلبات بدون الحاجة للتنقل بين أكثر من أداة.'],
  ['سارة - خدمة العملاء', 'لوحة واضحة، وكل المحادثات صارت أمام الفريق مع حالة كل عميل.'],
  ['عمر - تسويق', 'الحملات المجدولة وفرت علينا وقت كبير، والنتائج أصبحت أسهل في القراءة.'],
  ['خالد - عمليات', 'الربط مع المتجر وسير العمل كان عملي ومباشر.']
];

const faqs = [
  ['هل راسل بوت يدعم واتساب؟', 'نعم، تم تصميم المنصة لإدارة محادثات واتساب وقنوات التواصل من لوحة واحدة.'],
  ['هل يمكنني تجربة المنصة قبل الاشتراك؟', 'نعم، يمكنك البدء بتجربة والانتقال لاحقا إلى الخطة المناسبة.'],
  ['هل أحتاج بطاقة ائتمان للتجربة؟', 'لا تحتاج بطاقة ائتمان لبدء التجربة.'],
  ['هل يمكن ربط المتجر الإلكتروني؟', 'نعم، الخطة تدعم التكاملات مع المتاجر والتطبيقات حسب الباقة.']
];

function logo() {
  return `
    <a class="logo" href="#top" aria-label="RaselBot">
      <span class="logo-mark"><span class="chat-icon">●</span><i></i></span>
      <span><strong>RaselBot</strong><small>راسل بوت</small></span>
    </a>`;
}

function home() {
  root.innerHTML = `
    <header class="site-header">
      ${logo()}
      <nav aria-label="التنقل الرئيسي">
        <a href="#المنتجات">المنتجات</a>
        <a href="#الخصائص">الخصائص</a>
        <a href="#التسعير">التسعير</a>
        <a href="#login" data-login>تسجيل الدخول</a>
      </nav>
      <a class="subscribe" href="#التسعير">إشترك الآن</a>
    </header>
    <main>
      <section class="hero" id="top">
        <div class="hero-inner">
          <h1><span>أحدث ثورة في</span><span class="gradient-text">منصات التواصل الخاصة بك</span><span>اليوم مع <b>راسل بوت</b></span></h1>
          <svg class="scribble" viewBox="0 0 360 70" aria-hidden="true"><path d="M8 44C89 15 167 15 248 32C184 36 143 45 130 56C172 55 239 52 352 60" /></svg>
          <p>أرسل حملات واتساب متعددة وانغمس في محادثات سلسة وتعاون مع فريقك دون عناء.</p>
          <a class="primary-cta" href="#التسعير">🚀 إبدأ الآن</a>
          <div class="checks"><span>✓ عرض تجريبي مجاني</span><span>✓ لا حاجة لبطاقة الائتمان</span></div>
          <div class="meta-badge"><span class="meta-icon">∞</span><span><strong>Meta</strong><small>Business Partner</small></span></div>
        </div>
      </section>
      <section class="section integrations" id="المنتجات">
        <h2>تجربة تواصل متكاملة في لوحة عمل واحدة</h2>
        <div class="integration-layout">
          <div class="feature-grid">${features.map(([t, p, i, tone]) => `<article class="feature feature-${tone}"><span class="feature-icon">${i}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}</div>
          <div class="mockup-zone">
            ${['zapier', 'shopify', 'AI', 'zid', 'odoo'].map((app, i) => `<span class="app-logo app-${i}">${app}</span>`).join('')}
            <div class="dashboard" dir="ltr"><div class="dash-sidebar"><span></span><span></span><span></span><span></span></div><div class="dash-main"><div class="dash-top"></div><div class="dash-grid"><div class="dash-card long"></div><div class="dash-card"></div><div class="dash-card"></div><div class="dash-card tall"></div><div class="dash-card long green"></div></div></div></div>
          </div>
        </div>
      </section>
      <section class="section product-tiles" id="الخصائص"><h2>خدماتنا</h2><p>كل الأدوات المهمة لتشغيل المحادثات والرسائل والتسويق بوضوح.</p><div class="tiles">${products.map(([t, i]) => `<article class="tile"><div>${i}</div><h3>${t}</h3><p>حل مصمم ليجعل التواصل مع العملاء أسرع وأكثر تنظيما.</p></article>`).join('')}</div></section>
      <section class="section steps"><h2>دليل خطوة بخطوة لمنصتنا</h2><p>اكتشف منصتنا وما تقدمه لك من إمكانيات عبر خطوات واضحة.</p><div class="steps-row">${steps.map(([t, p], i) => `<article class="${i === 1 ? 'step active' : 'step'}"><span>${i + 1}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}</div></section>
      <section class="section pricing" id="التسعير"><h2>تسعير مرن</h2><p>سواء كنت فردا أو فريقا متناميا أو مؤسسة، ستجد الباقة المناسبة لاحتياجاتك.</p><div class="pricing-grid">${prices.map(([t, price, list, featured]) => `<article class="${featured ? 'price-card featured' : 'price-card'}"><h3>${t}</h3><div class="price">${price}<small> شهريا</small></div><ul>${list.map(item => `<li>✓ ${item}</li>`).join('')}</ul><a href="#login" data-login>اشترك الآن</a><button>عرض المزيد</button></article>`).join('')}</div></section>
      <section class="section testimonials"><h2>استكشف تعليقات العملاء الحقيقية</h2><div class="testimonial-grid">${testimonials.map(([n, p]) => `<article class="testimonial"><div class="stars">★★★★★</div><h3>${n}</h3><p>${p}</p></article>`).join('')}</div></section>
      <section class="section faq"><h2>الأسئلة الشائعة</h2><div class="faq-list">${faqs.map(([q, a], i) => `<article class="${i === 0 ? 'faq-item open' : 'faq-item'}"><button><span>${q}</span><span>⌄</span></button><p>${a}</p></article>`).join('')}</div></section>
      <section class="partners"><h2>شركاء نجاح</h2><p>موثوق ومستخدم من قبل أكثر من 1000 عميل</p><div class="partner-logos"><span class="partner bubble">▱</span><span class="partner zid">zid</span><span class="partner shop">S</span><span class="partner woo">WOO</span><span class="partner ai">AI</span><span class="partner link">⌁</span></div></section>
      <section class="cta-band"><div><h2>خليك معنا على تواصل</h2><p>اشترك في القائمة البريدية لتحصل على أحدث المنتجات وأفضل عروض راسل بوت.</p></div><form><input type="email" placeholder="البريد الإلكتروني" aria-label="البريد الإلكتروني"><button type="submit">إشترك الآن</button></form></section>
      <footer class="footer"><div class="footer-content">${logo()}${['روابط|الرئيسية|المنتجات|الخطط|تواصل معنا','الخدمات|Social Media|Terms of Service|Conditions générales','Resources|سياسة الخصوصية|من نحن|المدونة','المزيد|الأسئلة الشائعة|الدعم الفني|شركاؤنا'].map(col => { const parts = col.split('|'); return `<div class="footer-col"><h3>${parts[0]}</h3>${parts.slice(1).map(x => `<a href="#top">${x}</a>`).join('')}</div>`; }).join('')}</div><div class="footer-bottom"><div class="socials">f ◎ x</div><span>©2026 RaselBot. جميع الحقوق محفوظة.</span></div></footer>
    </main>
    <aside class="chat-prompt" aria-label="مساعدة فورية"><p>👋Hi! How can we help?</p><button>I have a question</button><button>Tell me more</button></aside>
    <button class="chat-bubble" aria-label="محادثة الدعم">●<span>1</span></button>
    <button class="side-spark" aria-label="اختصار">✳</button>`;
  bindHome();
}

function login() {
  root.innerHTML = `
    <main class="login-page" id="login">
      <section class="login-benefits">${logo()}<h1>كل ما تحتاجه لتنمية عملك مع راسل بوت</h1><ul><li>✓ خمس عشرة منصة تساعدك في التسويق بسهولة.</li><li>✓ حملات وربط رسائل آلية للمتاجر والتطبيقات.</li><li>✓ دعم للواتساب وقنوات تواصل متعددة.</li><li>✓ تحليلات ولوحة تحكم واضحة للفريق.</li></ul><button data-back>← الرجوع إلى الموقع</button></section>
      <section class="login-card"><h2>هلا 👋</h2><p>تسجيل الدخول إلى حسابك</p><button class="google">G</button><span class="divider">أو سجل دخولك باستخدام البريد الإلكتروني</span><label>البريد الإلكتروني<input type="email"></label><label>كلمة المرور<input type="password"></label><div class="login-row"><label><input type="checkbox"> تذكرني</label><a href="#">هل نسيت كلمة المرور؟</a></div><button class="login-submit">تسجيل الدخول</button><small class="supabase-note" data-config>جار فحص إعداد Supabase...</small><p class="signup">ليس لديك حساب؟ <a href="#" data-back>إنشاء حساب جديد</a></p></section>
    </main>`;
  document.querySelectorAll('[data-back]').forEach((el) => el.addEventListener('click', (event) => { event.preventDefault(); history.pushState(null, '', '/'); home(); }));
  getSupabaseConfig().then((config) => {
    const note = document.querySelector('[data-config]');
    if (note) note.textContent = config.configured ? 'Supabase متصل وجاهز لتفعيل تسجيل الدخول.' : 'Supabase جاهز للإضافة عند تعبئة مفاتيح البيئة في Vercel.';
  });
}

function bindHome() {
  document.querySelectorAll('[data-login]').forEach((el) => el.addEventListener('click', (event) => { event.preventDefault(); history.pushState(null, '', '#login'); login(); }));
  document.querySelectorAll('.faq-item button').forEach((button) => button.addEventListener('click', () => button.closest('.faq-item').classList.toggle('open')));
}

if (location.hash === '#login') login(); else home();
