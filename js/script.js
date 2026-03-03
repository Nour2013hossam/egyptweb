const artifacts = [
  { title: 'قناع توت عنخ آمون', era: 'الدولة الحديثة', location: 'وادي الملوك - الأقصر', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Tutankhamun_Mask.jpg', desc: 'تحفة ذهبية جنائزية للملك توت عنخ آمون، تعد رمزًا عالميًا للفن المصري.' },
  { title: 'حجر رشيد', era: 'العصر البطلمي', location: 'رشيد', museum: 'المتحف البريطاني', img: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Rosetta_Stone.JPG', desc: 'مفتاح فك رموز الهيروغليفية بفضل نصوصه الثلاثية.' },
  { title: 'تمثال نفرتيتي النصفي', era: 'الدولة الحديثة', location: 'تل العمارنة', museum: 'متحف برلين الجديد', img: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Nofretete_Neues_Museum.jpg', desc: 'أيقونة للجمال الملكي ودقة النحت المصري القديم.' },
  { title: 'الكاتب الجالس', era: 'الدولة القديمة', location: 'سقارة', museum: 'متحف اللوفر', img: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/The_Seated_Scribe%2C_Egypt.jpg', desc: 'تمثال يعكس مكانة الكتبة في الإدارة المصرية القديمة.' },
  { title: 'لوحة نارمر', era: 'العصر المبكر', location: 'هيراكونبوليس', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Narmer_Palette.jpg', desc: 'توثق توحيد مصر العليا والسفلى تحت حكم الملك نارمر.' },
  { title: 'تمثال رمسيس الثاني', era: 'الدولة الحديثة', location: 'ممفيس', museum: 'المتحف المصري الكبير', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/RamsesIIEgypt.jpg', desc: 'تمثال ضخم يجسد قوة وهيبة رمسيس الثاني.' },
  { title: 'تمثال حتشبسوت', era: 'الدولة الحديثة', location: 'الدير البحري', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Hatshepsut_statue.jpg', desc: 'يمثل الملكة حتشبسوت كحاكم قوي ومصلح سياسي.' },
  { title: 'مركب خوفو الشمسية', era: 'الدولة القديمة', location: 'الجيزة', museum: 'متحف مركب خوفو', img: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Khufu_ship.jpg', desc: 'مركب جنائزية خشبية ملكية ذات تصميم هندسي مذهل.' },
  { title: 'بردية إيبرس', era: 'الدولة الحديثة', location: 'طيبة', museum: 'جامعة لايبزغ', img: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Papyrus_Ebers.png', desc: 'من أهم البرديات الطبية في تاريخ الطب القديم.' },
  { title: 'تابوت توت عنخ آمون', era: 'الدولة الحديثة', location: 'وادي الملوك', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Inner_coffin_of_Tutankhamun.jpg', desc: 'تابوت ذهبي فاخر يحفظ الجسد الملكي بطقوس دقيقة.' },
  { title: 'تمثال أبو الهول', era: 'الدولة القديمة', location: 'الجيزة', museum: 'موقع الجيزة', img: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Sphinx_Giza.jpg', desc: 'حارس الهضبة الأسطوري برأس إنسان وجسد أسد.' },
  { title: 'تمثال منكاورع والملكة', era: 'الدولة القديمة', location: 'الجيزة', museum: 'متحف بوسطن', img: 'https://upload.wikimedia.org/wikipedia/commons/6/61/Menkaura_and_queen.jpg', desc: 'نموذج رفيع للنحت الملكي المتوازن في الدولة القديمة.' },
  { title: 'لوحة أمنحتب الثالث', era: 'الدولة الحديثة', location: 'طيبة', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Amenhotep_III_statue.jpg', desc: 'قطعة تعكس رفاهية الفن الملكي في عصر أمنحتب الثالث.' },
  { title: 'مومياء رمسيس الثاني', era: 'الدولة الحديثة', location: 'طيبة', museum: 'المتحف القومي للحضارة', img: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Ramesses_II_mummy.jpg', desc: 'إحدى أشهر المومياوات الملكية المحفوظة في مصر.' },
  { title: 'تمثال أخناتون', era: 'العمارنة', location: 'تل العمارنة', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Akhenaten_statue.jpg', desc: 'يجسد التحول الفني والديني في عصر أخناتون.' },
  { title: 'أبواب معبد الكرنك', era: 'الدولة الحديثة', location: 'الكرنك', museum: 'موقع الكرنك', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/KarnakGreatHypostyle.jpg', desc: 'أعمدة ونقوش ضخمة تروي طقوس الملوك والآلهة.' },
  { title: 'قارب الجنائز من دهشور', era: 'الدولة الوسطى', location: 'دهشور', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Ancient_Egyptian_boat_model.jpg', desc: 'نموذج لقوارب الطقوس المستخدمة في المعتقدات الجنائزية.' },
  { title: 'تمثال خفرع', era: 'الدولة القديمة', location: 'الجيزة', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Khafre_statue.jpg', desc: 'تمثال ديوريت فاخر يرمز إلى السلطة الملكية المقدسة.' },
  { title: 'لوحة حسابية من دير المدينة', era: 'الدولة الحديثة', location: 'دير المدينة', museum: 'المتحف المصري', img: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Ostracon_hieratic.jpg', desc: 'وثيقة يومية تكشف تنظيم العمل والحسابات لدى العمال.' },
  { title: 'تمثال أوزوريس البرونزي', era: 'العصر المتأخر', location: 'دلتا النيل', museum: 'متحف الإسكندرية', img: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Osiris_statuette.jpg', desc: 'قطعة دينية تجسد الإله أوزوريس في هيئة طقسية دقيقة.' }
];

const galleryItems = [
  { type: 'museums', title: 'المتحف المصري الكبير', img: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Grand_Egyptian_Museum_2023.jpg' },
  { type: 'monuments', title: 'أبو سمبل', img: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Abu_Simbel_Temple.jpg' },
  { type: 'artifacts', title: 'حجر رشيد', img: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Rosetta_Stone.JPG' },
  { type: 'museums', title: 'المتحف اليوناني الروماني', img: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Greco-Roman_Museum_Alexandria.jpg' },
  { type: 'monuments', title: 'معبد فيلة', img: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Philae_Temple_Aswan.jpg' },
  { type: 'artifacts', title: 'نفرتيتي', img: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Nofretete_Neues_Museum.jpg' },
  { type: 'monuments', title: 'معبد الأقصر', img: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/Luxor_Temple_night.jpg' },
  { type: 'artifacts', title: 'قناع توت عنخ آمون', img: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Tutankhamun_Mask.jpg' },
  { type: 'museums', title: 'متحف العلمين', img: 'https://upload.wikimedia.org/wikipedia/commons/6/68/El_Alamein_War_Museum_1.jpg' }
];

const $$ = (s, p = document) => p.querySelector(s);
const $$$ = (s, p = document) => [...p.querySelectorAll(s)];

window.addEventListener('load', () => setTimeout(() => $$('#loader')?.classList.add('hidden'), 700));

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const progress = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  const bar = $$('#scroll-progress');
  if (bar) bar.style.width = `${progress}%`;
  $$('.navbar')?.classList.toggle('scrolled', window.scrollY > 40);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      const bars = $$$('.bar i', e.target);
      bars.forEach((bar) => (bar.style.width = `${bar.dataset.width}%`));
      const counters = $$$('[data-counter]', e.target);
      counters.forEach((counter) => {
        if (counter.dataset.done) return;
        counter.dataset.done = '1';
        const target = Number(counter.dataset.counter);
        let value = 0;
        const step = Math.max(1, Math.ceil(target / 50));
        const timer = setInterval(() => {
          value += step;
          counter.textContent = value >= target ? target : value;
          if (value >= target) clearInterval(timer);
        }, 30);
      });
    }
  });
}, { threshold: 0.2 });
$$$('.reveal').forEach((el) => observer.observe(el));

$$$('.navbar a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

const tilt = (e, card) => {
  const r = card.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  card.style.transform = `perspective(900px) rotateX(${-(y - r.height / 2) / 20}deg) rotateY(${(x - r.width / 2) / 20}deg)`;
};
$$$('.tilt-card, .art-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => tilt(e, card));
  card.addEventListener('mouseleave', () => (card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'));
});

const heroTarget = $$('.parallax-target');
window.addEventListener('mousemove', (e) => {
  if (!heroTarget) return;
  const mx = (e.clientX / window.innerWidth - 0.5) * 16;
  const my = (e.clientY / window.innerHeight - 0.5) * 16;
  heroTarget.style.transform = `translate(${-mx}px, ${-my}px)`;
});

function initArtifacts() {
  const grid = $$('#artifacts-grid');
  if (!grid) return;
  grid.innerHTML = artifacts.map((a, i) => `
    <article class="art-card reveal" data-index="${i}">
      <img src="${a.img}" alt="${a.title}" loading="lazy" />
      <div class="meta"><h3>${a.title}</h3><p>${a.era}</p></div>
    </article>`).join('');

  $$$('.art-card').forEach((card) => {
    observer.observe(card);
    card.addEventListener('click', () => openArtifactModal(artifacts[Number(card.dataset.index)]));
    card.addEventListener('mousemove', (e) => tilt(e, card));
    card.addEventListener('mouseleave', () => (card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'));
  });
}

function openArtifactModal(artifact) {
  $$('#modal-image').src = artifact.img;
  $$('#modal-image').alt = artifact.title;
  $$('#modal-title').textContent = artifact.title;
  $$('#modal-era').textContent = `العصر: ${artifact.era}`;
  $$('#modal-location').textContent = `مكان الاكتشاف: ${artifact.location}`;
  $$('#modal-museum').textContent = `المتحف الحالي: ${artifact.museum}`;
  $$('#modal-description').textContent = artifact.desc;
  $$('#artifact-modal').classList.add('show');
}

$$('#close-modal')?.addEventListener('click', () => $$('#artifact-modal').classList.remove('show'));
$$('#artifact-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'artifact-modal') e.currentTarget.classList.remove('show');
});

function initGallery() {
  const grid = $$('#gallery-grid');
  if (!grid) return;
  const render = (filter = 'all') => {
    grid.innerHTML = galleryItems
      .filter((it) => filter === 'all' || it.type === filter)
      .map((item) => `<figure class="masonry-item reveal" data-title="${item.title}"><img src="${item.img}" alt="${item.title}" loading="lazy" /><span>${item.title}</span></figure>`)
      .join('');
    $$$('.masonry-item').forEach((it) => {
      observer.observe(it);
      it.addEventListener('click', () => {
        $$('#lightbox-image').src = it.querySelector('img').src;
        $$('#lightbox-caption').textContent = it.dataset.title;
        $$('#lightbox').classList.add('show');
      });
    });
  };

  render();
  $$$('.filter-btn').forEach((btn) => btn.addEventListener('click', () => {
    $$$('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render(btn.dataset.filter);
  }));
}

$$('#close-lightbox')?.addEventListener('click', () => $$('#lightbox').classList.remove('show'));
$$('#lightbox')?.addEventListener('click', (e) => {
  if (e.target.id === 'lightbox') e.currentTarget.classList.remove('show');
});

initArtifacts();
initGallery();
