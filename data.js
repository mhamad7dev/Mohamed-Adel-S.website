/* ============ كل محتوى الموقع هون - عدّل هون بس ============ */
/* كل نص مكتوب بلغتين: { ar: "...", en: "..." } */

const UI = {
  ar: {
    nav_home: "الرئيسية", nav_projects: "مشاريعي", nav_learn: "شروحات برمجية",
    projects: "مشاريعي", see: "شوف مشاريعي", learn: "شروحات برمجية",
    open: "فتح المشروع", code: "الكود على GitHub", nolive: "بدون رابط مباشر",
    hint: "اسحب يمين لعرض باقي المشاريع", back: "العودة إلى الشروحات",
    nav_contact: "تواصل معي", contact: "تواصل معي", contact_btn: "تواصل معي",
    contact_sub: "حابب نحكي أو تتابع شغلي؟ هدول روابطي:"
  },
  en: {
    nav_home: "Home", nav_projects: "Projects", nav_learn: "Coding tutorials",
    projects: "My projects", see: "View my projects", learn: "Coding tutorials",
    open: "Open project", code: "Code on GitHub", nolive: "No live link",
    hint: "Swipe to see more projects", back: "Back to tutorials",
    nav_contact: "Contact", contact: "Contact me", contact_btn: "Contact me",
    contact_sub: "Want to talk or follow my work? Here are my links:"
  }
};

const SITE = {
  name: "Mohamed Adel",
  role: "Front-end Developer & Designer",
  bio: {
    ar: "بصمّم وبطوّر مواقع جذابة بتتجاوب مع كل أنواع الشاشات. عم تعلّم الباك إند باستمرار (APIs وربط المواقع بقواعد البيانات)، وخطتي الجاية تصميم برامج أندرويد متكاملة.",
    en: "I design and build attractive websites that adapt to every screen size. I'm continuously learning back-end (APIs and connecting sites to databases), and my next goal is building complete Android apps."
  },
  photo: "assets/me.webp",
  instagram: "https://www.instagram.com/mhamad.adil.dev",
  github: "https://github.com/mhamad7dev"
};

const CONTACT = [
  { icon: "tg", title: { ar: "قناتي على تيليغرام", en: "My Telegram channel" }, handle: "@Mhamad7Dev", url: "https://t.me/Mhamad7Dev" },
  { icon: "gh", title: { ar: "حسابي على GitHub", en: "My GitHub" }, handle: "@mhamad7dev", url: "https://github.com/mhamad7dev" },
  { icon: "ig", title: { ar: "حسابي على إنستغرام", en: "My Instagram" }, handle: "@mhamad.adil.dev", url: SITE.instagram }
];

const PROJECTS = [
  {
    title: "Advanced Weather Dashboard",
    desc: {
      ar: "لوحة طقس متطورة: توقعات بالساعة وللأسبوع، جودة الهواء، حركة الشمس، وبحث عن أي مدينة.",
      en: "An advanced weather dashboard: hourly and weekly forecasts, air quality, sun movement, and search for any city."
    },
    img: "assets/weather-dashboard.webp",
    tags: ["Dashboard", "API"],
    live: "https://mhamad7dev.github.io/Advanced-Weather-Dashboard-/",
    code: "https://github.com/mhamad7dev/Advanced-Weather-Dashboard-"
  },
  {
    title: "Weather App",
    desc: {
      ar: "تطبيق طقس سريع بتصميم مناسب للموبايل: الطقس الحالي، الساعات الجاية، وتوقعات الأسبوع.",
      en: "A fast, mobile-friendly weather app: current conditions, the next few hours, and a weekly forecast."
    },
    img: "assets/weather-app.webp",
    tags: ["Responsive", "API"],
    live: "https://mhamad7dev.github.io/Weather-App/",
    code: "https://github.com/mhamad7dev/Weather-App"
  },
  {
    title: "3D Portfolio",
    desc: {
      ar: "موقع بورتفوليو بكيبورد ثلاثي الأبعاد تفاعلي، مبني بـ TypeScript وبيدعم العربي والإنجليزي.",
      en: "An interactive portfolio with a 3D keyboard, built with TypeScript and supporting Arabic and English."
    },
    img: "assets/3d-portfolio.webp",
    tags: ["TypeScript", "3D"],
    live: "",
    code: "https://github.com/mhamad7dev/3D-PORTFOLIO"
  }
];

const TUTORIALS = [
  {
    id: "glass-border",
    title: { ar: "كيف تعمل بوردر من زجاج", en: "How to make a glass border" },
    desc: {
      ar: "بطاقة زجاجية شفافة بحدود لامعة وانعكاس يتحرك عند المرور عليها.",
      en: "A clear glass card with bright edges and a reflection that moves on hover."
    },
    demo: {
      ar: `<div class="demo crystal-stage">
  <div class="crystal-card" dir="rtl">
    <h3>زجاج صافي (Crystal Glass)</h3>
    <p>هالبطاقة بتبيّن اللي وراها بوضوح، وبتعتمد على انعكاس الحواف وتأثير التمرير لإبراز حدودها.</p>
  </div>
</div>`,
      en: `<div class="demo crystal-stage">
  <div class="crystal-card" dir="ltr">
    <h3>Crystal Glass</h3>
    <p>This card shows everything behind it clearly, relying on edge reflections and hover effects to highlight its boundaries.</p>
  </div>
</div>`
    },
    img: "",
    steps: {
      ar: [
        "حط البطاقة فوق خلفية فيها ألوان أو صورة، حتى يبين اللي ورا الزجاج.",
        "استخدم تدرجًا أبيض شبه شفاف للخلفية، وبوردر رفيع لتحديد الحواف.",
        "أضف لمعانًا داخليًا وظلًا خفيفًا، واستخدم backdrop-filter لتغبيش الخلفية.",
        "أضف طبقة انعكاس بـ ::before، وحرّكها عند المرور على البطاقة.",
        "وقت الـ hover، ارفع البطاقة شوي وقوّي لمعان الحواف والظل."
      ],
      en: [
        "Place the card over a colorful background or image so the scene behind the glass is visible.",
        "Use a semi-transparent white gradient for the background and a thin border to define the edges.",
        "Add an inner highlight and soft shadow, then blur the background with backdrop-filter.",
        "Add a reflection layer with ::before and move it across the card on hover.",
        "On hover, lift the card slightly and brighten its border and shadow."
      ]
    },
    codeSnippets: [
      {
        title: { ar: "HTML", en: "HTML" },
        code: `<div class="crystal-card">
  <h3>Crystal Glass</h3>
  <p>A clear glass card with a soft reflection.</p>
</div>`
      },
      {
        title: { ar: "CSS", en: "CSS" },
        code: `.crystal-card {
  position: relative;
  overflow: hidden;
  max-width: 360px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 25px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.08),
    rgba(255, 255, 255, 0.01)
  );
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.4),
    0 10px 30px rgba(0, 0, 0, 0.2);
  color: #fff;
  transition: all 0.35s ease;
}

.crystal-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    to right,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transform: skewX(-25deg);
  transition: left 0.6s ease;
  pointer-events: none;
}

.crystal-card:hover {
  transform: translateY(-5px);
  border-color: rgba(255, 255, 255, 0.6);
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.14),
    rgba(255, 255, 255, 0.03)
  );
  box-shadow:
    inset 0 1px 2px rgba(255, 255, 255, 0.7),
    0 16px 36px rgba(0, 0, 0, 0.16);
}

.crystal-card:hover::before {
  left: 150%;
}`
      }
    ]
  },
  {
    id: "gradient-text",
    title: { ar: "كيف تعمل نص بألوان متدرجة", en: "How to make gradient text" },
    desc: { ar: "تلوين الخط بتدرج بدل لون واحد", en: "Color your text with a gradient instead of one color" },
    demo: '<div class="demo" style="background:#101a17"><div class="grad-demo">Gradient</div></div>',
    img: "",
    steps: {
      ar: [
        "حط التدرج كخلفية للنص باستخدام linear-gradient.",
        "قصّ الخلفية على شكل الحروف بـ background-clip: text.",
        "خلّي لون الخط شفاف حتى يبيّن التدرج."
      ],
      en: [
        "Set the gradient as the text background using linear-gradient.",
        "Clip the background to the letter shapes with background-clip: text.",
        "Make the text color transparent so the gradient shows through."
      ]
    },
    code: ".title {\n  background: linear-gradient(90deg, #9bbfa9, #d8c39a);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}"
  },
  {
    id: "gray-to-color-on-hover",
    title: { ar: "تحويل الصورة من رمادي إلى ألوان عند المرور عليها", en: "Gray to color on hover on image" },
    desc: { ar: "تأثير CSS يحوّل الصورة من رمادي إلى ألوان عند المرور عليها", en: "A CSS effect that turns an image from gray to color on hover" },
    demo: '<div class="demo gray-to-color-demo"><img class="gray-to-color" src="assets/gray-to-color-image.webp" alt="Sample image"></div>',
    img: "",
    steps: {
      ar: [
        "ضع الصورة داخل عنصر يحتوي على فئة CSS لتطبيق التأثير.",
        "استخدم filter: saturate(0%) لجعل الصورة رمادية في الحالة العادية.",
        "أضف تأثير الانتقال transition لتنعيم التحول.",
        "عند المرور على العنصر، أعد ألوان الصورة باستخدام filter: saturate(100%)."
      ],
      en: [
        "Place the image inside an element with a CSS class to apply the effect.",
        "Use filter: saturate(0%) to make the image gray in its normal state.",
        "Add a transition effect to smooth the change.",
        "On hover, restore the image colors using filter: saturate(100%)."
      ]
    },
    code: `.gray-to-color {
  filter: saturate(0%);
  border: 2px solid whitesmoke;
  height: min(45vh, 300px);
  object-fit: cover;
  border-radius: 12px;
  position: relative;
  transition: filter 0.4s ease, transform 0.4s ease;
  cursor: pointer;
}

.gray-to-color:hover {
  filter: saturate(100%);
  z-index: 1;
  transform: scale(1.2);
}`
  },
  {
    id: "emoji-rating",
    title: { ar: "تقييم بالإيموجي باستخدام Range", en: "Emoji rating with a range slider" },
    desc: {
      ar: "أنشئ مقياس تقييم تفاعليًا يتغير فيه الإيموجي والوصف مع تحريك شريط التقييم.",
      en: "Create an interactive rating control that updates its emoji and label as the slider moves."
    },
    demo: `<div class="demo emoji-rating-demo">
  <div class="emoji-rating-card" data-emoji-rating>
    <div class="emoji-rating-emoji" aria-hidden="true">😍</div>
    <p class="emoji-rating-comment" aria-live="polite">super</p>
    <input class="emoji-rating-input" type="range" min="1" max="5" step="1" value="5" aria-label="Rate your experience">
  </div>
</div>`,
    img: "",
    steps: {
      ar: [
        "العنصر الرئيسي يجمع مكونات التقييم، وميزة data-emoji-rating تساعد JavaScript على العثور عليه.",
        "العنصر emoji-rating-emoji يعرض الإيموجي المناسب لقيمة التقييم.",
        "الفقرة emoji-rating-comment تعرض وصف التقييم، وaria-live تعلن تغييره لقارئات الشاشة.",
        "حقل range يعطي المستخدم خمس درجات من 1 إلى 5، وتبدأ القيمة من 5."
      ],
      en: [
        "The main container groups the rating controls, and data-emoji-rating lets JavaScript find it.",
        "The emoji-rating-emoji element displays the emoji for the selected rating.",
        "The emoji-rating-comment paragraph shows the rating label; aria-live announces updates to screen readers.",
        "The range input provides five values from 1 to 5 and starts at 5."
      ]
    },
    codeSnippets: [
      {
        title: { ar: "HTML", en: "HTML" },
        code: `<div class="emoji-rating-demo">
  <div class="emoji-rating-card" data-emoji-rating>
    <div class="emoji-rating-emoji" aria-hidden="true">😍</div>
    <p class="emoji-rating-comment" aria-live="polite">super</p>
    <input
      class="emoji-rating-input"
      type="range"
      min="1"
      max="5"
      step="1"
      value="5"
      aria-label="Rate your experience"
    >
  </div>
</div>`
      },
      {
        title: { ar: "CSS", en: "CSS" },
        code: `.emoji-rating-demo {
  display: grid;
  place-items: center;
  min-height: 330px;
  padding: 24px;
  background: linear-gradient(95deg, #1e7ea0, #4d96c7);
}

.emoji-rating-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  padding: 28px 30px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
}

.emoji-rating-emoji {
  font-size: 5rem;
}

.emoji-rating-comment {
  font-size: 1.5rem;
}

.emoji-rating-input {
  width: 100%;
  height: 2rem;
  accent-color: #167bea;
}`
      },
      {
        title: { ar: "JavaScript", en: "JavaScript" },
        code: `const card = document.querySelector("[data-emoji-rating]");
const emoji = card.querySelector(".emoji-rating-emoji");
const comment = card.querySelector(".emoji-rating-comment");
const rating = card.querySelector(".emoji-rating-input");

const emojiArr = ["😡", "😞", "😐", "😊", "😍"];
const textArr = ["Very Bad", "Bad", "Okay", "Good", "super"];

function update() {
  const value = Number(rating.value);
  emoji.textContent = emojiArr[value - 1];
  comment.textContent = textArr[value - 1];
}

rating.addEventListener("input", update);
update();`
      }
    ]
  }
];
