/* =========================================
   UMNA — HOMEPAGE INTERACTIONS
========================================= */

const loader = document.getElementById("loader");
const header = document.getElementById("header");
const menu = document.getElementById("fullscreenMenu");
const menuTrigger = document.getElementById("menuTrigger");
const menuClose = document.getElementById("menuClose");
const languageButton = document.getElementById("languageButton");
const languageDropdown = document.getElementById("languageDropdown");
const currentLanguage = document.getElementById("currentLanguage");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("loaded");
  }, 500);
});

document.getElementById("year").textContent = new Date().getFullYear();

/* HEADER SCROLL */

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 60);
}

window.addEventListener("scroll", updateHeader);
updateHeader();

/* FULLSCREEN NAVIGATION */

function openMenu() {
  menu.classList.add("open");
  menu.setAttribute("aria-hidden", "false");
  document.body.classList.add("menu-open");
  menuTrigger.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  menu.classList.remove("open");
  menu.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
  menuTrigger.setAttribute("aria-expanded", "false");
}

menuTrigger.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

document.querySelectorAll(".menu-links a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
    languageDropdown.classList.remove("open");
  }
});

/* LANGUAGE SELECTOR */

languageButton.addEventListener("click", () => {
  languageDropdown.classList.toggle("open");
});

document.addEventListener("click", event => {
  if (!event.target.closest(".language-switch")) {
    languageDropdown.classList.remove("open");
  }
});

const translations = {
  en: {
    menu: "MENU",
    heroEyebrow: "AN INDEPENDENT FOUNDATION",
    heroTitle: 'A vision beyond borders.<br>A purpose beyond <em>generations.</em>',
    heroDescription: "Bringing people together through knowledge, leadership and meaningful cooperation.",
    discover: "DISCOVER UMNA",
    heroBottom: "KNOWLEDGE · DIALOGUE · COOPERATION",
    scroll: "SCROLL TO EXPLORE",
    introLabel: "INTRODUCTION",
    introTitle: 'Ideas shape societies.<br>People shape the <em>future.</em>',
    introText: "UMNA is a foundation built around the belief that knowledge, thoughtful dialogue and responsible leadership can contribute to a better future.",
    aboutLink: "MORE ABOUT UMNA",
    architectureCaption: "A SHARED SPACE FOR IDEAS AND PURPOSE.",
    valuesLabel: "WHAT WE STAND FOR",
    valuesTitle: 'Principles that<br>guide our <em>purpose.</em>',
    valueOneTitle: "Knowledge",
    valueOneText: "Encouraging learning, research and intellectual development.",
    valueTwoTitle: "Leadership",
    valueTwoText: "Supporting responsible leadership and the development of people.",
    valueThreeTitle: "Cooperation",
    valueThreeText: "Creating connections through dialogue and shared understanding.",
    initiativesLabel: "OUR INITIATIVES",
    initiativesTitle: 'A space for ideas<br>to become <em>action.</em>',
    initiativesIntro: "Discover the initiatives that are part of the UMNA ecosystem.",
    initiativeTag: "UMNA INITIATIVE",
    initiativeDescription: "A space dedicated to women's participation, ideas and initiatives.",
    exploreInitiative: "EXPLORE INITIATIVE",
    approachLabel: "OUR APPROACH",
    approachTitle: 'From understanding<br>to <em>meaningful action.</em>',
    approachOneTitle: "Discover",
    approachOneText: "Identifying challenges, questions and opportunities.",
    approachTwoTitle: "Understand",
    approachTwoText: "Learning through research and the exchange of perspectives.",
    approachThreeTitle: "Develop",
    approachThreeText: "Turning knowledge and ideas into meaningful initiatives.",
    approachFourTitle: "Connect",
    approachFourText: "Building relationships through dialogue and cooperation.",
    closingEyebrow: "THE NEXT CHAPTER BEGINS WITH US",
    closingTitle: 'The future is shaped by those who choose to <em>build it.</em>',
    contactLink: "GET IN TOUCH",
    footerDescription: "A foundation for knowledge, leadership and meaningful cooperation.",
    footerExplore: "EXPLORE",
    footerContact: "CONTACT",
    rights: "ALL RIGHTS RESERVED.",
    footerNote: "BUILT WITH PURPOSE.",
    close: "CLOSE",
    menuEyebrow: "EXPLORE UMNA",
    navHome: "Home",
    navAbout: "About UMNA",
    navInitiatives: "Initiatives",
    navResearch: "Research",
    navGallery: "Gallery",
    navContact: "Contact",
    menuBottom: "KNOWLEDGE · DIALOGUE · COOPERATION"
  },

  tr: {
    menu: "MENÜ",
    heroEyebrow: "BAĞIMSIZ BİR VAKIF",
    heroTitle: 'Sınırların ötesinde bir vizyon.<br>Nesillerin ötesinde bir <em>amaç.</em>',
    heroDescription: "Bilgi, liderlik ve anlamlı iş birliği aracılığıyla insanları bir araya getiriyoruz.",
    discover: "UMNA'YI KEŞFET",
    heroBottom: "BİLGİ · DİYALOG · İŞ BİRLİĞİ",
    scroll: "KEŞFETMEK İÇİN KAYDIR",
    introLabel: "GİRİŞ",
    introTitle: 'Fikirler toplumları şekillendirir.<br>Geleceği ise <em>insanlar.</em>',
    introText: "UMNA; bilgi, düşünceye dayalı diyalog ve sorumlu liderliğin daha iyi bir geleceğe katkı sağlayabileceği inancıyla kurulmuş bir vakıftır.",
    aboutLink: "UMNA HAKKINDA",
    architectureCaption: "FİKİRLER VE AMAÇLAR İÇİN ORTAK BİR ALAN.",
    valuesLabel: "İLKELERİMİZ",
    valuesTitle: 'Amacımıza yön veren<br><em>ilkeler.</em>',
    valueOneTitle: "Bilgi",
    valueOneText: "Öğrenmeyi, araştırmayı ve entelektüel gelişimi teşvik etmek.",
    valueTwoTitle: "Liderlik",
    valueTwoText: "Sorumlu liderliği ve bireylerin gelişimini desteklemek.",
    valueThreeTitle: "İş Birliği",
    valueThreeText: "Diyalog ve ortak anlayış yoluyla bağlar kurmak.",
    initiativesLabel: "GİRİŞİMLERİMİZ",
    initiativesTitle: 'Fikirlerin eyleme<br>dönüştüğü <em>alan.</em>',
    initiativesIntro: "UMNA çatısı altındaki girişimleri keşfedin.",
    initiativeTag: "UMNA GİRİŞİMİ",
    initiativeDescription: "Kadınların katılımına, fikirlerine ve girişimlerine adanmış bir alan.",
    exploreInitiative: "GİRİŞİMİ KEŞFET",
    approachLabel: "YAKLAŞIMIMIZ",
    approachTitle: 'Anlamaktan<br><em>anlamlı eyleme.</em>',
    approachOneTitle: "Keşfet",
    approachOneText: "Zorlukları, soruları ve fırsatları belirlemek.",
    approachTwoTitle: "Anla",
    approachTwoText: "Araştırma ve farklı bakış açılarının paylaşımıyla öğrenmek.",
    approachThreeTitle: "Geliştir",
    approachThreeText: "Bilgi ve fikirleri anlamlı girişimlere dönüştürmek.",
    approachFourTitle: "Bağ Kur",
    approachFourText: "Diyalog ve iş birliği yoluyla ilişkiler geliştirmek.",
    closingEyebrow: "YENİ BÖLÜM BİZİMLE BAŞLIYOR",
    closingTitle: 'Gelecek, onu inşa etmeyi seçenler tarafından <em>şekillenir.</em>',
    contactLink: "İLETİŞİME GEÇ",
    footerDescription: "Bilgi, liderlik ve anlamlı iş birliği için bir vakıf.",
    footerExplore: "KEŞFET",
    footerContact: "İLETİŞİM",
    rights: "TÜM HAKLARI SAKLIDIR.",
    footerNote: "BİR AMAÇLA İNŞA EDİLDİ.",
    close: "KAPAT",
    menuEyebrow: "UMNA'YI KEŞFET",
    navHome: "Ana Sayfa",
    navAbout: "UMNA Hakkında",
    navInitiatives: "Girişimler",
    navResearch: "Araştırma",
    navGallery: "Galeri",
    navContact: "İletişim",
    menuBottom: "BİLGİ · DİYALOG · İŞ BİRLİĞİ"
  },

  ar: {
    menu: "القائمة",
    heroEyebrow: "مؤسسة مستقلة",
    heroTitle: 'رؤية تتجاوز الحدود.<br>وهدف يتجاوز <em>الأجيال.</em>',
    heroDescription: "نجمع الناس من خلال المعرفة والقيادة والتعاون الهادف.",
    discover: "اكتشف UMNA",
    heroBottom: "المعرفة · الحوار · التعاون",
    scroll: "تابع للاستكشاف",
    introLabel: "مقدمة",
    introTitle: 'الأفكار تشكّل المجتمعات.<br>والناس يصنعون <em>المستقبل.</em>',
    introText: "UMNA مؤسسة تؤمن بأن المعرفة والحوار الواعي والقيادة المسؤولة يمكن أن تسهم في بناء مستقبل أفضل.",
    aboutLink: "المزيد عن UMNA",
    architectureCaption: "مساحة مشتركة للأفكار والهدف.",
    valuesLabel: "ما نؤمن به",
    valuesTitle: 'مبادئ توجّه<br><em>رسالتنا.</em>',
    valueOneTitle: "المعرفة",
    valueOneText: "تشجيع التعلم والبحث والتطور الفكري.",
    valueTwoTitle: "القيادة",
    valueTwoText: "دعم القيادة المسؤولة وتنمية الأفراد.",
    valueThreeTitle: "التعاون",
    valueThreeText: "بناء الروابط من خلال الحوار والتفاهم المشترك.",
    initiativesLabel: "مبادراتنا",
    initiativesTitle: 'مساحة تتحول فيها الأفكار<br>إلى <em>عمل.</em>',
    initiativesIntro: "اكتشف المبادرات التي تشكل جزءاً من منظومة UMNA.",
    initiativeTag: "مبادرة UMNA",
    initiativeDescription: "مساحة مخصصة لمشاركة المرأة وأفكارها ومبادراتها.",
    exploreInitiative: "اكتشف المبادرة",
    approachLabel: "نهجنا",
    approachTitle: 'من الفهم<br>إلى <em>العمل الهادف.</em>',
    approachOneTitle: "اكتشف",
    approachOneText: "تحديد التحديات والأسئلة والفرص.",
    approachTwoTitle: "افهم",
    approachTwoText: "التعلم من خلال البحث وتبادل وجهات النظر.",
    approachThreeTitle: "طوّر",
    approachThreeText: "تحويل المعرفة والأفكار إلى مبادرات هادفة.",
    approachFourTitle: "تواصل",
    approachFourText: "بناء العلاقات من خلال الحوار والتعاون.",
    closingEyebrow: "الفصل القادم يبدأ معنا",
    closingTitle: 'المستقبل يصنعه من يختارون <em>بناءه.</em>',
    contactLink: "تواصل معنا",
    footerDescription: "مؤسسة من أجل المعرفة والقيادة والتعاون الهادف.",
    footerExplore: "استكشف",
    footerContact: "اتصل بنا",
    rights: "جميع الحقوق محفوظة.",
    footerNote: "بُني بهدف.",
    close: "إغلاق",
    menuEyebrow: "استكشف UMNA",
    navHome: "الرئيسية",
    navAbout: "عن UMNA",
    navInitiatives: "المبادرات",
    navResearch: "الأبحاث",
    navGallery: "المعرض",
    navContact: "اتصل بنا",
    menuBottom: "المعرفة · الحوار · التعاون"
  }
};

function setLanguage(language) {
  const dictionary = translations[language];

  if (!dictionary) return;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  currentLanguage.textContent = language.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (dictionary[key]) {
      element.innerHTML = dictionary[key];
    }
  });

  languageDropdown.classList.remove("open");
  localStorage.setItem("umna-language", language);
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

const savedLanguage = localStorage.getItem("umna-language") || "en";
setLanguage(savedLanguage);

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observerInstance.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}
