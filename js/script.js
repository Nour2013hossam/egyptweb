const artifacts = [
  { title: "قناع توت عنخ آمون", era: "الأسرة 18", location: "وادي الملوك", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Tutankhamun_Mask.jpg", desc: "تحفة ذهبية جنائزية تجسد براعة الصياغة الملكية." },
  { title: "حجر رشيد", era: "بطلمي", location: "رشيد", museum: "المتحف البريطاني", img: "https://upload.wikimedia.org/wikipedia/commons/2/26/Rosetta_Stone.JPG", desc: "مفتاح فك رموز الهيروغليفية بثلاث لغات." },
  { title: "تمثال نفرتيتي", era: "الأسرة 18", location: "تل العمارنة", museum: "متحف برلين الجديد", img: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Nofretete_Neues_Museum.jpg", desc: "أيقونة الجمال والفن في عصر أخناتون." },
  { title: "الكاتب الجالس", era: "الدولة القديمة", location: "سقارة", museum: "اللوفر", img: "https://upload.wikimedia.org/wikipedia/commons/8/8f/The_Seated_Scribe%2C_Egypt.jpg", desc: "تمثال واقعي يعكس مكانة المعرفة في مصر." },
  { title: "لوحة نارمر", era: "بدايات الأسرات", location: "هيراكومبوليس", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Narmer_Palette.jpg", desc: "توثق توحيد مصر العليا والسفلى." },
  { title: "تمثال رمسيس الثاني", era: "الأسرة 19", location: "منف", museum: "المتحف المصري الكبير", img: "https://upload.wikimedia.org/wikipedia/commons/7/77/Statue_Ramesses_II.jpg", desc: "تمثال ضخم يبرز هيبة الفرعون المحارب." },
  { title: "تمثال حتشبسوت", era: "الأسرة 18", location: "الدير البحري", museum: "المتروبوليتان", img: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Hatshepsut_Metropolitan_Museum.jpg", desc: "يعبر عن قوة المرأة في الحكم المصري." },
  { title: "مركب خوفو", era: "الدولة القديمة", location: "الجيزة", museum: "متحف مركب خوفو", img: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Khufu_ship.jpg", desc: "مركب جنائزي خشبي محفوظ بدقة مذهلة." },
  { title: "بردية إيبرس", era: "الدولة الحديثة", location: "الأقصر", museum: "جامعة لايبزيغ", img: "https://upload.wikimedia.org/wikipedia/commons/3/35/Ebers_Papyrus.jpg", desc: "أحد أهم نصوص الطب في العالم القديم." },
  { title: "التابوت الذهبي لتوت", era: "الأسرة 18", location: "وادي الملوك", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/7/70/Tutankhamun_sarcophagus.jpg", desc: "يعكس الطقوس الجنائزية الملكية بتفاصيل فاخرة." },
  { title: "تمثال أبو الهول", era: "الدولة القديمة", location: "الجيزة", museum: "موقع الجيزة", img: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kheops-Pyramid.jpg", desc: "رمز حارس الأهرامات وأسرارها." },
  { title: "تمثال أمنحتب الثالث", era: "الأسرة 18", location: "طيبة", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/5/59/Amenhotep_III.jpg", desc: "يبرز فخامة البلاط في عصر الازدهار." },
  { title: "تميمة الجعران", era: "الدولة الوسطى", location: "الفيوم", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/1/11/Scarab_amulet.jpg", desc: "تعويذة مرتبطة بالتجدد والحماية الروحية." },
  { title: "رأس أخناتون", era: "الأسرة 18", location: "العمارنة", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Akhenaten_head.jpg", desc: "يمثل الأسلوب الفني المختلف في فترة العمارنة." },
  { title: "مومياء رمسيس الثاني", era: "الأسرة 19", location: "الدير البحري", museum: "المتحف القومي للحضارة", img: "https://upload.wikimedia.org/wikipedia/commons/6/63/Ramesses_II_Mummy.jpg", desc: "توثق مهارة التحنيط وطقوس الخلود." },
  { title: "تمثال خفرع", era: "الدولة القديمة", location: "الجيزة", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/1/14/Khafre_statue.jpg", desc: "من أشهر تماثيل الديوريت الملكية." },
  { title: "لوح كانوب", era: "العصر المتأخر", location: "الإسكندرية", museum: "المتحف البريطاني", img: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Canopus_Decree.jpg", desc: "مرسوم رسمي يعكس الإدارة البطلمية." },
  { title: "إناء الألباستر", era: "الدولة الوسطى", location: "بني حسن", museum: "اللوفر", img: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Alabaster_vase_Egypt.jpg", desc: "قطعة فنية وظيفية بزخرفة دقيقة." },
  { title: "تمثال أوزوريس", era: "العصر المتأخر", location: "أبيدوس", museum: "المتحف المصري", img: "https://upload.wikimedia.org/wikipedia/commons/0/03/Osiris_statue.jpg", desc: "يجسد رمز البعث والحياة الأخرى." },
  { title: "صندوق أوشابتي", era: "الدولة الحديثة", location: "طيبة", museum: "متحف بروكلين", img: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Ushabti_box.jpg", desc: "مجموعة جنائزية لخدمة المتوفى في العالم الآخر." }
];

const onReady = () => {
  document.getElementById("loader")?.classList.add("hidden");

  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.16 });
  revealEls.forEach((el) => observer.observe(el));

  const header = document.querySelector(".site-header");
  const progress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 35);
    const h = document.documentElement;
    const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (progress) progress.style.width = `${p}%`;
  });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const hero = document.querySelector("[data-parallax]");
  if (hero) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      hero.style.transform = `translate(${x * -0.4}px, ${y * -0.4}px)`;
    });
  }

  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.transform = `perspective(700px) rotateX(${-(y / rect.height - 0.5) * 10}deg) rotateY(${(x / rect.width - 0.5) * 10}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = "perspective(700px) rotateX(0) rotateY(0)"; });
  });

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      let n = 0;
      const tick = setInterval(() => {
        n += Math.max(1, Math.ceil(target / 80));
        if (n >= target) {
          n = target;
          clearInterval(tick);
        }
        el.textContent = n;
      }, 18);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.8 });
  document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

  initArtifactGrid();
  initGalleryFilter();
  initLightbox();
};

function initArtifactGrid() {
  const grid = document.getElementById("artifactGrid");
  if (!grid) return;
  artifacts.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "artifact-card reveal";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" class="zoom" />
      <div class="meta"><h3>${idx + 1}. ${item.title}</h3><small>${item.era}</small></div>
      <div class="overlay-text">اضغط لعرض التفاصيل</div>`;
    card.addEventListener("click", () => openArtifactModal(item));
    grid.appendChild(card);
  });
}

function openArtifactModal(item) {
  const modal = document.getElementById("artifactModal");
  if (!modal) return;
  document.getElementById("modalImage").src = item.img;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalDetails").textContent = `العصر: ${item.era} | موقع الاكتشاف: ${item.location} | المتحف الحالي: ${item.museum}. ${item.desc}`;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

document.getElementById("closeModal")?.addEventListener("click", () => {
  const modal = document.getElementById("artifactModal");
  modal?.classList.remove("show");
  modal?.setAttribute("aria-hidden", "true");
});

document.getElementById("artifactModal")?.addEventListener("click", (e) => {
  if (e.target.id === "artifactModal") {
    e.currentTarget.classList.remove("show");
    e.currentTarget.setAttribute("aria-hidden", "true");
  }
});

function initGalleryFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll("#galleryGrid img");
  if (!buttons.length || !items.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      items.forEach((img) => {
        const show = filter === "all" || img.dataset.category === filter;
        img.style.display = show ? "block" : "none";
      });
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  if (!lightbox || !lightboxImage) return;

  document.querySelectorAll("#galleryGrid img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightbox.classList.add("show");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  document.getElementById("closeLightbox")?.addEventListener("click", () => {
    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") {
      lightbox.classList.remove("show");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });
}

window.addEventListener("load", onReady);
