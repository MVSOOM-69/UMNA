(() => {
  "use strict";

  const translations = {
    en: {
      navAbout:"About",navVision:"Vision & Mission",navStructure:"Structure",navInitiatives:"Initiatives",navContact:"Contact",
      globeCaption:"A SHARED WORLD. A SHARED RESPONSIBILITY.",heroEyebrow:"UNITED MUSLIM NATIONS ASSOCIATION",heroTitle:"Beyond Borders.<br><em>Beyond Perspectives.</em>",heroDescription:"An independent platform for research, strategic dialogue and ideas that contribute to a more thoughtful global future.",discover:"DISCOVER UMNA",heroBottomLeft:"RESEARCH · DIALOGUE · COOPERATION",heroBottomRight:"EST. WITH PURPOSE",
      sectionAbout:"ABOUT UMNA",aboutEyebrow:"WHO WE ARE",aboutTitle:"Ideas that connect.<br><em>Perspectives that matter.</em>",aboutLead:"UMNA is an independent think tank working to understand the challenges shaping our world.",aboutText:"Through interdisciplinary research, strategic foresight and structured dialogue, we bring people and perspectives together to explore complex regional and global issues. We believe meaningful progress begins with knowledge, grows through exchange and takes shape through responsible action.",principleOne:"Intellectual openness",principleOneText:"Welcoming diverse perspectives and rigorous inquiry.",principleTwo:"Human dignity",principleTwoText:"Keeping people and their rights at the centre.",principleThree:"Responsible impact",principleThreeText:"Turning insight into constructive contribution.",
      sectionVision:"VISION & MISSION",visionLabel:"OUR VISION",visionTitle:"A world shaped by <em>understanding.</em>",visionText:"We envision a future in which informed dialogue, shared knowledge and cooperation help build a more just, peaceful and inclusive international community.",missionLabel:"OUR MISSION",missionTitle:"Knowledge into <em>meaningful action.</em>",missionText:"Our mission is to examine emerging challenges, develop thoughtful policy perspectives and create spaces where decision-makers, researchers and young people can exchange ideas.",visionFoot:"JUSTICE · HUMAN DIGNITY · RESPONSIBLE GOVERNANCE",
      sectionStructure:"OUR STRUCTURE",structureEyebrow:"A CONNECTED ECOSYSTEM",structureTitle:"Different paths.<br><em>One shared purpose.</em>",structureIntro:"UMNA brings together initiatives that contribute to knowledge, dialogue and social development.",umnaCard:"The foundation and central platform connecting research, strategic dialogue and international cooperation.",officialWebsite:"OFFICIAL WEBSITE",annisaCard:"A platform dedicated to women's participation, leadership, dialogue and contribution.",exploreCouncil:"EXPLORE THE COUNCIL",igaCard:"A knowledge programme exploring the intellectual, scientific and cultural legacy of the Islamic Golden Age.",knowledgeInitiative:"KNOWLEDGE INITIATIVE",
      sectionMethod:"HOW WE WORK",methodEyebrow:"FROM INSIGHT TO CONTRIBUTION",methodTitle:"A process built on<br><em>curiosity and purpose.</em>",exploreTitle:"Explore",exploreText:"We investigate complex issues through research, analysis and forward-looking perspectives.",exchangeTitle:"Exchange",exchangeText:"We create structured spaces for dialogue between disciplines, generations and communities.",contributeTitle:"Contribute",contributeText:"We share insights and develop ideas that can support thoughtful decisions and positive change.",
      sectionInitiatives:"AREAS OF WORK",initiativesEyebrow:"OUR FOCUS",initiativesTitle:"Understanding today's world.<br><em>Preparing for tomorrow.</em>",initiativesIntro:"Our work spans interconnected fields that help explain the forces shaping societies and international relations.",workOne:"Policy Analysis",workOneText:"Evidence-informed perspectives on public policy and international affairs.",workTwo:"Strategic Dialogue",workTwoText:"Constructive exchange among people, institutions and communities.",workThree:"Global Risk Analysis",workThreeText:"Exploring emerging risks, uncertainty and long-term global trends.",workFour:"Governance Studies",workFourText:"Examining institutions, accountability and responsible governance.",workFive:"Leadership Development",workFiveText:"Encouraging informed, ethical and capable future leadership.",workSix:"International Cooperation",workSixText:"Building bridges across borders through shared understanding.",
      sectionImpact:"OUR COMMITMENT",impactEyebrow:"A LONG-TERM PERSPECTIVE",impactTitle:"Progress begins<br>with <em>understanding.</em>",impactStatement:"We seek to contribute to a world where knowledge informs decisions, dialogue builds trust and cooperation creates possibilities.",impactPillarOne:"KNOWLEDGE",impactPillarTwo:"DIALOGUE",impactPillarThree:"COOPERATION",
      sectionContact:"CONTACT",contactEyebrow:"START A CONVERSATION",contactTitle:"Ideas grow<br><em>when shared.</em>",contactText:"For enquiries, collaboration and further information, connect with UMNA through our official channels.",emailLabel:"EMAIL",phoneLabel:"PHONE",websiteLabel:"WEBSITE",footerText:"United Muslim Nations Association<br>Knowledge. Dialogue. Cooperation.",backTop:"BACK TO TOP",rights:"All rights reserved."
    },
    tr: {
      navAbout:"Hakkımızda",navVision:"Vizyon ve Misyon",navStructure:"Yapımız",navInitiatives:"Çalışma Alanları",navContact:"İletişim",
      globeCaption:"ORTAK BİR DÜNYA. ORTAK BİR SORUMLULUK.",heroEyebrow:"BİRLEŞMİŞ MİLLETLER MÜSLÜMANLAR DERNEĞİ",heroTitle:"Sınırların Ötesinde.<br><em>Perspektiflerin Ötesinde.</em>",heroDescription:"Daha bilinçli bir küresel geleceğe katkı sunan araştırma, stratejik diyalog ve fikirler için bağımsız bir platform.",discover:"UMNA'YI KEŞFEDİN",heroBottomLeft:"ARAŞTIRMA · DİYALOG · İŞ BİRLİĞİ",heroBottomRight:"ANLAMLI BİR AMAÇLA",
      sectionAbout:"UMNA HAKKINDA",aboutEyebrow:"BİZ KİMİZ",aboutTitle:"Bağ kuran fikirler.<br><em>Önem taşıyan perspektifler.</em>",aboutLead:"UMNA, dünyamızı şekillendiren sorunları anlamak için çalışan bağımsız bir düşünce kuruluşudur.",aboutText:"Disiplinler arası araştırma, stratejik öngörü ve yapılandırılmış diyalog yoluyla insanları ve farklı bakış açılarını bir araya getirerek bölgesel ve küresel meseleleri inceliyoruz. Anlamlı ilerlemenin bilgiyle başladığına, fikir alışverişiyle geliştiğine ve sorumlu eylemlerle şekillendiğine inanıyoruz.",principleOne:"Entelektüel açıklık",principleOneText:"Farklı bakış açılarına ve titiz araştırmaya açık olmak.",principleTwo:"İnsan onuru",principleTwoText:"İnsanı ve haklarını merkeze almak.",principleThree:"Sorumlu etki",principleThreeText:"Bilgiyi yapıcı katkıya dönüştürmek.",
      sectionVision:"VİZYON VE MİSYON",visionLabel:"VİZYONUMUZ",visionTitle:"Anlayışla şekillenen <em>bir dünya.</em>",visionText:"Bilinçli diyalog, ortak bilgi ve iş birliğinin daha adil, barışçıl ve kapsayıcı bir uluslararası toplumun oluşmasına katkı sunduğu bir gelecek hayal ediyoruz.",missionLabel:"MİSYONUMUZ",missionTitle:"Bilgiden <em>anlamlı eyleme.</em>",missionText:"Misyonumuz; ortaya çıkan sorunları incelemek, düşünülmüş politika perspektifleri geliştirmek ve karar vericilerin, araştırmacıların ve gençlerin fikir alışverişinde bulunabileceği ortamlar oluşturmaktır.",visionFoot:"ADALET · İNSAN ONURU · SORUMLU YÖNETİŞİM",
      sectionStructure:"YAPIMIZ",structureEyebrow:"BİRBİRİNE BAĞLI BİR YAPI",structureTitle:"Farklı yollar.<br><em>Ortak bir amaç.</em>",structureIntro:"UMNA; bilgiye, diyaloğa ve toplumsal gelişime katkı sunan girişimleri bir araya getirir.",umnaCard:"Araştırma, stratejik diyalog ve uluslararası iş birliğini bir araya getiren vakıf ve merkez platform.",officialWebsite:"RESMÎ WEB SİTESİ",annisaCard:"Kadınların katılımına, liderliğine, diyaloğuna ve katkısına odaklanan bir platform.",exploreCouncil:"KONSEYİ KEŞFEDİN",igaCard:"İslam'ın Altın Çağı'nın düşünsel, bilimsel ve kültürel mirasını inceleyen bir bilgi programı.",knowledgeInitiative:"BİLGİ PROGRAMI",
      sectionMethod:"ÇALIŞMA YÖNTEMİMİZ",methodEyebrow:"ANLAYIŞTAN KATKIYA",methodTitle:"Merak ve amaç üzerine<br><em>kurulu bir süreç.</em>",exploreTitle:"Keşfet",exploreText:"Karmaşık meseleleri araştırma, analiz ve geleceğe yönelik bakış açılarıyla inceleriz.",exchangeTitle:"Paylaş",exchangeText:"Disiplinler, nesiller ve topluluklar arasında diyalog için yapılandırılmış ortamlar oluştururuz.",contributeTitle:"Katkı sun",contributeText:"Bilinçli kararları ve olumlu değişimi destekleyebilecek fikirler geliştiririz.",
      sectionInitiatives:"ÇALIŞMA ALANLARI",initiativesEyebrow:"ODAK NOKTAMIZ",initiativesTitle:"Bugünün dünyasını anlamak.<br><em>Yarına hazırlanmak.</em>",initiativesIntro:"Çalışmalarımız, toplumları ve uluslararası ilişkileri şekillendiren dinamikleri anlamaya yardımcı olan bağlantılı alanları kapsar.",workOne:"Politika Analizi",workOneText:"Kamu politikası ve uluslararası meselelere ilişkin kanıta dayalı perspektifler.",workTwo:"Stratejik Diyalog",workTwoText:"İnsanlar, kurumlar ve topluluklar arasında yapıcı fikir alışverişi.",workThree:"Küresel Risk Analizi",workThreeText:"Yeni ortaya çıkan riskleri, belirsizlikleri ve uzun vadeli küresel eğilimleri incelemek.",workFour:"Yönetişim Çalışmaları",workFourText:"Kurumları, hesap verebilirliği ve sorumlu yönetişimi incelemek.",workFive:"Liderlik Gelişimi",workFiveText:"Bilinçli, etik ve yetkin geleceğin liderlerini teşvik etmek.",workSix:"Uluslararası İş Birliği",workSixText:"Ortak anlayış yoluyla sınırlar arasında köprüler kurmak.",
      sectionImpact:"TAAHHÜDÜMÜZ",impactEyebrow:"UZUN VADELİ BİR BAKIŞ",impactTitle:"İlerleme,<br><em>anlayışla başlar.</em>",impactStatement:"Bilginin kararlara yön verdiği, diyaloğun güven oluşturduğu ve iş birliğinin yeni imkânlar yarattığı bir dünyaya katkı sunmayı amaçlıyoruz.",impactPillarOne:"BİLGİ",impactPillarTwo:"DİYALOG",impactPillarThree:"İŞ BİRLİĞİ",
      sectionContact:"İLETİŞİM",contactEyebrow:"İLETİŞİMİ BAŞLATALIM",contactTitle:"Paylaşıldıkça<br><em>fikirler büyür.</em>",contactText:"Sorularınız, iş birliği ve daha fazla bilgi için resmî kanallarımız üzerinden UMNA ile iletişime geçebilirsiniz.",emailLabel:"E-POSTA",phoneLabel:"TELEFON",websiteLabel:"WEB SİTESİ",footerText:"Birleşmiş Milletler Müslümanlar Derneği<br>Bilgi. Diyalog. İş Birliği.",backTop:"YUKARI DÖN",rights:"Tüm hakları saklıdır."
    },
    ar: {
      navAbout:"من نحن",navVision:"الرؤية والرسالة",navStructure:"الهيكل",navInitiatives:"المبادرات",navContact:"اتصل بنا",
      globeCaption:"عَالَمٌ مُشْتَرَك. مَسْؤُولِيَّةٌ مُشْتَرَكَة.",heroEyebrow:"جمعية الأمم المتحدة للمسلمين",heroTitle:"ما وراء الحدود.<br><em>وما وراء وجهات النظر.</em>",heroDescription:"منصة مستقلة للبحث والحوار الاستراتيجي والأفكار التي تسهم في بناء مستقبل عالمي أكثر وعياً.",discover:"اكتشفوا UMNA",heroBottomLeft:"البحث · الحوار · التعاون",heroBottomRight:"رسالة هادفة",
      sectionAbout:"عن UMNA",aboutEyebrow:"من نحن",aboutTitle:"أفكار تجمعنا.<br><em>ورؤى تصنع الفرق.</em>",aboutLead:"UMNA مركز فكر مستقل يعمل على فهم التحديات التي تشكّل عالمنا.",aboutText:"من خلال البحث متعدد التخصصات والاستشراف الاستراتيجي والحوار المنظم، نجمع الأشخاص ووجهات النظر لدراسة القضايا الإقليمية والعالمية المعقدة. نؤمن بأن التقدم الحقيقي يبدأ بالمعرفة وينمو بالتبادل ويتجسد بالعمل المسؤول.",principleOne:"الانفتاح الفكري",principleOneText:"الترحيب بتنوع وجهات النظر والبحث الدقيق.",principleTwo:"الكرامة الإنسانية",principleTwoText:"وضع الإنسان وحقوقه في صميم الاهتمام.",principleThree:"الأثر المسؤول",principleThreeText:"تحويل الرؤى إلى مساهمات بنّاءة.",
      sectionVision:"الرؤية والرسالة",visionLabel:"رؤيتنا",visionTitle:"عالم تصوغه <em>المعرفة المتبادلة.</em>",visionText:"نتطلع إلى مستقبل يسهم فيه الحوار الواعي والمعرفة المشتركة والتعاون في بناء مجتمع دولي أكثر عدلاً وسلاماً وشمولاً.",missionLabel:"رسالتنا",missionTitle:"من المعرفة إلى <em>العمل الهادف.</em>",missionText:"تتمثل رسالتنا في دراسة التحديات الناشئة وتطوير رؤى مدروسة للسياسات وتهيئة مساحات يتبادل فيها صناع القرار والباحثون والشباب الأفكار.",visionFoot:"العدالة · الكرامة الإنسانية · الحوكمة المسؤولة",
      sectionStructure:"هيكلنا",structureEyebrow:"منظومة مترابطة",structureTitle:"مسارات مختلفة.<br><em>هدف مشترك.</em>",structureIntro:"تجمع UMNA مبادرات تسهم في المعرفة والحوار والتنمية المجتمعية.",umnaCard:"المؤسسة والمنصة المركزية التي تربط البحث والحوار الاستراتيجي والتعاون الدولي.",officialWebsite:"الموقع الرسمي",annisaCard:"منصة مخصصة لمشاركة المرأة وقيادتها وحوارها ومساهمتها.",exploreCouncil:"اكتشفوا المجلس",igaCard:"برنامج معرفي يستكشف الإرث الفكري والعلمي والثقافي للعصر الذهبي الإسلامي.",knowledgeInitiative:"مبادرة معرفية",
      sectionMethod:"منهجية عملنا",methodEyebrow:"من الرؤية إلى المساهمة",methodTitle:"مسار يقوم على<br><em>الفضول والهدف.</em>",exploreTitle:"نستكشف",exploreText:"ندرس القضايا المعقدة من خلال البحث والتحليل والرؤى المستقبلية.",exchangeTitle:"نتبادل",exchangeText:"نوفر مساحات منظمة للحوار بين التخصصات والأجيال والمجتمعات.",contributeTitle:"نساهم",contributeText:"نتشارك الرؤى ونطور أفكاراً تدعم القرارات الواعية والتغيير الإيجابي.",
      sectionInitiatives:"مجالات العمل",initiativesEyebrow:"محاور تركيزنا",initiativesTitle:"فهم عالم اليوم.<br><em>والاستعداد للغد.</em>",initiativesIntro:"تشمل أعمالنا مجالات مترابطة تساعد على فهم القوى التي تشكل المجتمعات والعلاقات الدولية.",workOne:"تحليل السياسات",workOneText:"رؤى قائمة على الأدلة بشأن السياسات العامة والشؤون الدولية.",workTwo:"الحوار الاستراتيجي",workTwoText:"تبادل بنّاء بين الأفراد والمؤسسات والمجتمعات.",workThree:"تحليل المخاطر العالمية",workThreeText:"دراسة المخاطر الناشئة وحالات عدم اليقين والاتجاهات العالمية طويلة الأمد.",workFour:"دراسات الحوكمة",workFourText:"دراسة المؤسسات والمساءلة والحوكمة المسؤولة.",workFive:"تنمية القيادة",workFiveText:"تشجيع قيادة مستقبلية واعية وأخلاقية وكفؤة.",workSix:"التعاون الدولي",workSixText:"بناء جسور عبر الحدود من خلال الفهم المشترك.",
      sectionImpact:"التزامنا",impactEyebrow:"رؤية طويلة الأمد",impactTitle:"يبدأ التقدم<br><em>بالفهم.</em>",impactStatement:"نسعى إلى الإسهام في عالم توجه فيه المعرفة القرارات، ويبني فيه الحوار الثقة، ويخلق فيه التعاون فرصاً جديدة.",impactPillarOne:"المعرفة",impactPillarTwo:"الحوار",impactPillarThree:"التعاون",
      sectionContact:"اتصل بنا",contactEyebrow:"لنبدأ حواراً",contactTitle:"تنمو الأفكار<br><em>عندما نتشاركها.</em>",contactText:"للاستفسارات والتعاون والمزيد من المعلومات، يمكنكم التواصل مع UMNA عبر قنواتها الرسمية.",emailLabel:"البريد الإلكتروني",phoneLabel:"الهاتف",websiteLabel:"الموقع الإلكتروني",footerText:"جمعية الأمم المتحدة للمسلمين<br>المعرفة. الحوار. التعاون.",backTop:"العودة إلى الأعلى",rights:"جميع الحقوق محفوظة."
    }
  };

  const htmlKeys = new Set(["heroTitle","aboutTitle","visionTitle","missionTitle","structureTitle","methodTitle","initiativesTitle","impactTitle","contactTitle","footerText"]);
  const languageButtons = document.querySelectorAll(".lang-btn");
  const nav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");

  function setLanguage(language) {
    const dictionary = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (!(key in dictionary)) return;
      if (htmlKeys.has(key)) element.innerHTML = dictionary[key];
      else element.textContent = dictionary[key];
    });
    languageButtons.forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("umna-language", language); } catch (_) {}
    closeMenu();
  }

  languageButtons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

  function closeMenu() {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 680) closeMenu(); });

  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("umna-language") || "en"; } catch (_) {}
  setLanguage(savedLanguage);
  document.getElementById("year").textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // A CSS orb remains visible if WebGL or the Three.js CDN is unavailable.
  async function initialiseGlobe() {
    const container = document.getElementById("globe-container");
    if (!container) return;
    try {
      const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.z = 6.8;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      const globe = new THREE.Group();
      scene.add(globe);

      const sphereGeometry = new THREE.SphereGeometry(1.52, 80, 80);
      const sphereMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x9e344c, roughness: 0.36, metalness: 0.12,
        clearcoat: 0.8, clearcoatRoughness: 0.24
      });
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      globe.add(sphere);

      const grid = new THREE.Mesh(
        new THREE.SphereGeometry(1.535, 36, 24),
        new THREE.MeshBasicMaterial({ color: 0xf3b4b8, wireframe: true, transparent: true, opacity: 0.11 })
      );
      globe.add(grid);

      const ambient = new THREE.AmbientLight(0xffdce0, 1.2);
      scene.add(ambient);
      const keyLight = new THREE.PointLight(0xffb2b7, 95, 20);
      keyLight.position.set(-3.5, 4, 5);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0x9d304b, 75, 20);
      rimLight.position.set(4, -2, -3);
      scene.add(rimLight);

      const particleCount = 360;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const radius = 2.05 + Math.random() * 1.15;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.cos(phi);
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
        color: 0xf4c6c8, size: 0.012, transparent: true, opacity: 0.48, sizeAttenuation: true
      }));
      scene.add(particles);

      let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
      container.addEventListener("pointermove", event => {
        const rect = container.getBoundingClientRect();
        pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35;
        pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.22;
      }, { passive: true });
      container.addEventListener("pointerleave", () => { pointerX = 0; pointerY = 0; }, { passive: true });

      function resize() {
        const rect = container.getBoundingClientRect();
        const width = Math.max(1, Math.round(rect.width));
        const height = Math.max(1, Math.round(rect.height));
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      }
      resize();
      if ("ResizeObserver" in window) new ResizeObserver(resize).observe(container);
      else window.addEventListener("resize", resize, { passive: true });

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let frame = 0;
      function animate() {
        frame = requestAnimationFrame(animate);
        if (!reducedMotion) {
          targetX += (pointerY - targetX) * 0.025;
          targetY += (pointerX - targetY) * 0.025;
          globe.rotation.x = targetX;
          globe.rotation.y += 0.0018 + (targetY - globe.rotation.y) * 0.018;
          particles.rotation.y -= 0.00025;
        }
        renderer.render(scene, camera);
      }
      animate();
      const fallback = container.querySelector(".globe-fallback");
      if (fallback) fallback.style.opacity = "0";
      window.addEventListener("pagehide", () => {
        cancelAnimationFrame(frame);
        renderer.dispose();
        sphereGeometry.dispose();
        sphereMaterial.dispose();
      }, { once: true });
    } catch (error) {
      console.warn("UMNA globe fallback active:", error);
      // Keep the CSS globe visible; the rest of the website remains fully functional.
    }
  }
  initialiseGlobe();
})();