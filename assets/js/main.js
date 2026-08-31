/**
 * FH MANDIRI STONE - Ultra-Fast Interactive JS System (No External Libs)
 * Pabrik & Supplier Batu Alam Cirebon
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollAnimations();
  initStoneCalculator();
  initCatalogTabs();
  initProductModals();
  initFaqAccordion();
  initSalesToast();
});

/* -------------------------------------------------------------------------- */
/* 0. Mobile Hamburger Navigation                                             */
/* -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mobileNav');
  if (!toggle || !nav) return;

  function closeNav() {
    nav.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeNav();
  });
}

/* -------------------------------------------------------------------------- */
/* 1. Scroll Animations (Native IntersectionObserver)                       */
/* -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 2. Batu Alam Requirement & Price Calculator                                */
/* -------------------------------------------------------------------------- */
function initStoneCalculator() {
  const calcForm = document.getElementById('stoneCalcForm');
  if (!calcForm) return;

  const lengthInput = document.getElementById('calcLength');
  const heightInput = document.getElementById('calcHeight');
  const typeSelect = document.getElementById('calcType');
  const sizeSelect = document.getElementById('calcSize');

  const resArea = document.getElementById('resArea');
  const resPcs = document.getElementById('resPcs');
  const resEstPrice = document.getElementById('resEstPrice');
  const btnWaCalc = document.getElementById('btnWaCalc');

  const prices = {
    'andesit-bakar': { name: 'Batu Andesit Bakar (Flame)', price: 135000 },
    'andesit-bintik': { name: 'Batu Andesit Bintik / Alur', price: 150000 },
    'palimanan': { name: 'Batu Palimanan Yellow/Cream', price: 140000 },
    'batu-candi': { name: 'Batu Candi Hitam', price: 145000 },
    'wallcladding': { name: 'Wallcladding 3D Minimalis', price: 175000 },
    'templek': { name: 'Batu Templek Acak', price: 95000 },
    'koral-sikat': { name: 'Batu Koral Sikat / Pebble', price: 110000 }
  };

  const pcsPerM2 = {
    '10x20': 50,
    '15x30': 22.2,
    '20x40': 12.5,
    '30x60': 5.5,
    '40x40': 6.25,
    'acak': 1
  };

  function updateCalculation() {
    const l = parseFloat(lengthInput.value) || 0;
    const h = parseFloat(heightInput.value) || 0;
    const area = Math.max(0, l * h);

    const typeKey = typeSelect.value;
    const sizeKey = sizeSelect.value;

    const stoneObj = prices[typeKey] || { name: 'Batu Alam Cirebon', price: 135000 };
    const multiplier = pcsPerM2[sizeKey] || 22.2;

    const totalPcs = Math.ceil(area * multiplier);
    const totalPrice = area * stoneObj.price;

    resArea.textContent = area.toFixed(1) + ' m²';
    resPcs.textContent = sizeKey === 'acak' ? 'Sesuai Paket' : totalPcs + ' Keping';
    resEstPrice.textContent = 'Rp ' + totalPrice.toLocaleString('id-ID');

    // Build WA Link
    const waPhone = '6285224000888';
    const waText = encodeURIComponent(
      `Halo FH Mandiri Stone (Pabrik Batu Alam Cirebon),\n\n` +
      `Saya ingin berkonsultasi & order batu alam:\n` +
      `• Jenis: ${stoneObj.name}\n` +
      `• Ukuran: ${sizeKey} cm\n` +
      `• Luas Area: ${area.toFixed(1)} m² (${l}m x ${h}m)\n` +
      `• Estimasi Kebutuhan: ${totalPcs} keping\n` +
      `• Estimasi Biaya: Rp ${totalPrice.toLocaleString('id-ID')}\n\n` +
      `Mohon info stok, penawaran harga terbaik & biaya pengiriman. Terima kasih!`
    );

    btnWaCalc.href = `https://wa.me/${waPhone}?text=${waText}`;
  }

  lengthInput.addEventListener('input', updateCalculation);
  heightInput.addEventListener('input', updateCalculation);
  typeSelect.addEventListener('change', updateCalculation);
  sizeSelect.addEventListener('change', updateCalculation);

  updateCalculation();
}

/* -------------------------------------------------------------------------- */
/* 3. Catalog Filtering                                                       */
/* -------------------------------------------------------------------------- */
function initCatalogTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const catalogItems = document.querySelectorAll('.catalog-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      catalogItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
          setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => { item.style.display = 'none'; }, 200);
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Product Modal Specifications                                            */
/* -------------------------------------------------------------------------- */
const productDetailsData = {
  'andesit-bakar': {
    title: 'Batu Andesit Bakar (Flame Finish)',
    category: 'Batu Andesit Cirebon Grade A',
    img: 'assets/images/andesit-bakar.jpg',
    desc: 'Batu Andesit Bakar Cirebon memiliki tekstur alami anti-licin hasil proses pembakaran (flame finish). Sangat populer untuk fasad rumah minimalis, carport, dinding pagar, dan lanskap luar ruangan.',
    sizes: '10x20 cm, 15x30 cm, 20x40 cm, 30x60 cm, 40x40 cm (Tebal standard 1.4 cm - 2.0 cm)',
    finishing: 'Bakar / Flame Finish (Presisi Mesin Potong)',
    price: 'Rp 130.000 - Rp 165.000 / m²',
    app: 'Carport, Dinding Fasad, Kolam Renang, Pagar, Dinding Garasi'
  },
  'andesit-bintik': {
    title: 'Batu Andesit Bintik Cipanca / Alur',
    category: 'Batu Andesit Premium Cirebon',
    img: 'assets/images/andesit-bintik.jpg',
    desc: 'Batu Andesit dengan motif bintik hitam alami khas Gunung Ciremai. Tersedia juga dalam varian alur lurus, alur catur, dan alur diagonal untuk memberikan kesan 3D yang elegan pada dinding.',
    sizes: '15x30 cm, 20x40 cm, 30x60 cm',
    finishing: 'Polos, Honed, Bintik Basa, Motif Alur',
    price: 'Rp 140.000 - Rp 180.000 / m²',
    app: 'Dinding Fasad Depan, Pilar Rumah, Pagar Minimalis, Wall Feature'
  },
  'palimanan-yellow': {
    title: 'Batu Palimanan Yellow & Cream',
    category: 'Batu Alam Eksotis Cirebon',
    img: 'assets/images/palimanan-yellow.jpg',
    desc: 'Batu Alam Palimanan khas Cirebon dengan serat kayu hangat bernuansa emas/kuning dan krem. Memberikan tampilan mewah, tropis, dan hangat pada bangunan.',
    sizes: '10x20 cm, 15x30 cm, 20x40 cm',
    finishing: 'RTA (Rata Alam), Smooth / Rata Mesin',
    price: 'Rp 135.000 - Rp 170.000 / m²',
    app: 'Dinding Pilar, Interior Accent Wall, Fasad Villa, Pagar'
  },
  'batu-candi': {
    title: 'Batu Candi Merah & Hitam Cirebon',
    category: 'Batu Karakter Alam Klasik',
    img: 'assets/images/batu-candi.jpg',
    desc: 'Batu Candi bertekstur pori alami yang sejuk dan eksotis. Memberikan nuansa etnik kontemporer dan suasana tropis segar pada hunian Anda.',
    sizes: '10x20 cm, 15x30 cm, 20x40 cm',
    finishing: 'Rata Mesin (RTM), Rata Alam (RTA)',
    price: 'Rp 125.000 - Rp 160.000 / m²',
    app: 'Area Dinding Water Feature, Kolam Ikan, Taman, Fasad Klasik'
  },
  'wallcladding-3d': {
    title: 'Wallcladding 3D / Batu Seri Kombinasi',
    category: 'Panel Wall Cladding Modern',
    img: 'assets/images/wallcladding-3d.jpg',
    desc: 'Wallcladding batu alam terpasang presisi pada panel siap pasang. Menggabungkan potongan Andesit, Palimanan, dan Cupang Gajah secara artistik 3 dimensi.',
    sizes: '18x40 cm, 20x50 cm (Panel Siap Pasang)',
    finishing: 'Kombinasi RTA & Potong Mesin Minimalis',
    price: 'Rp 165.000 - Rp 210.000 / m²',
    app: 'Dinding Utama Ruang Tamu, Fasad Utama, Backdrop TV, Pilar'
  },
  'ukiran-relief': {
    title: 'Relief & Ornamen Ukiran Batu Paras',
    category: 'Seni Ukir Asli Pengrajin Cirebon',
    img: 'assets/images/ukiran-relief.jpg',
    desc: 'Karya seni ukiran batu alam buatan tangan (handcrafted) pengrajin berpengalaman. Motif bunga lotus, kaligrafi, pemandangan, dan custom ornamen lis moulding.',
    sizes: 'Custom Ukuran (Ketebalan 5 cm - 10 cm)',
    finishing: 'Ukiran Tangan 3D High Relief',
    price: 'Mulai Rp 450.000 / unit (Custom sesuai motif)',
    app: 'Ornamen Dinding Utama, Hiasan Kolam Renang, Gerbang, Taman'
  },
  'templek-purwakarta': {
    title: 'Batu Templek Acak & Salagedang',
    category: 'Batu Alam Acak Natural',
    img: 'assets/images/templek-purwakarta.jpg',
    desc: 'Batu potongan acak tebal tipis alami yang sangat kuat dan tahan cuaca ekstrim. Cocok untuk lantai carport gaya rustic dan dinding pagar alami.',
    sizes: 'Acak / Flat Natural Slabs',
    finishing: 'Rata Alam Asli (Natural Cleaved)',
    price: 'Rp 85.000 - Rp 115.000 / m²',
    app: 'Lantai Carport, Pathways Taman, Dinding Pagar Rustic'
  },
  'koral-sikat': {
    title: 'Batu Koral Sikat / Pebble Stone',
    category: 'Batu Batuan Hias Carport & Taman',
    img: 'assets/images/koral-sikat.jpg',
    desc: 'Batu koral hias pilihan (Putih Italian, Hitam Alor, Merah Maron, Hijau Sukabumi). Ideal untuk pengerjaan lantai koral sikat carport bermotif dan hiasan taman.',
    sizes: 'Ukuran Granul 1-2 cm, 2-3 cm (Kemasan Karung 15 kg)',
    finishing: 'Natural Rounded Smooth Pebble',
    price: 'Rp 65.000 - Rp 95.000 / karung',
    app: 'Lantai Carport Koral Sikat, Pedestrian, Taburan Taman Dry Garden'
  }
};

function initProductModals() {
  const backdrop = document.getElementById('productModal');
  const closeBtn = document.getElementById('closeModalBtn');
  if (!backdrop || !closeBtn) return;

  const mImg = document.getElementById('modalImg');
  const mTitle = document.getElementById('modalTitle');
  const mCat = document.getElementById('modalCat');
  const mDesc = document.getElementById('modalDesc');
  const mSizes = document.getElementById('modalSizes');
  const mFinishing = document.getElementById('modalFinishing');
  const mPrice = document.getElementById('modalPrice');
  const mApp = document.getElementById('modalApp');
  const mWaBtn = document.getElementById('modalWaBtn');

  document.querySelectorAll('.open-product-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-product');
      const data = productDetailsData[key];
      if (!data) return;

      mImg.src = data.img;
      mTitle.textContent = data.title;
      mCat.textContent = data.category;
      mDesc.textContent = data.desc;
      mSizes.textContent = data.sizes;
      mFinishing.textContent = data.finishing;
      mPrice.textContent = data.price;
      mApp.textContent = data.app;

      const waMsg = encodeURIComponent(`Halo FH Mandiri Stone, saya tertarik dengan produk ${data.title}. Mohon informasi ketersediaan stok & harga grosir pabrik.`);
      mWaBtn.href = `https://wa.me/6285224000888?text=${waMsg}`;

      backdrop.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => {
    backdrop.classList.remove('active');
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('active');
  });
}

/* -------------------------------------------------------------------------- */
/* 5. FAQ Accordion                                                           */
/* -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-btn');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    if (!btn || !content) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        const c = i.querySelector('.faq-content');
        const ic = i.querySelector('.faq-icon');
        if (c) c.style.maxHeight = null;
        if (ic) ic.style.transform = 'rotate(0deg)';
      });

      if (!isOpen) {
        item.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Live Order Notification Toast                                           */
/* -------------------------------------------------------------------------- */
function initSalesToast() {
  const toast = document.getElementById('salesToast');
  if (!toast) return;

  const sampleOrders = [
    { name: 'Bpk. Irfan', city: 'Bandung', detail: 'Pesan 140 m² Batu Andesit Bakar 30x60' },
    { name: 'Ibu Ratna', city: 'Surabaya', detail: 'Pesan 85 m² Batu Palimanan RTA' },
    { name: 'CV. Karya Semesta', city: 'Jakarta Selatan', detail: 'Pesan 320 m² Andesit Bintik & Wallcladding' },
    { name: 'Bpk. Hendra', city: 'Semarang', detail: 'Pesan 60 m² Batu Candi Merah & Koral Sikat' },
    { name: 'PT. Bali Konstruksi', city: 'Denpasar', detail: 'Pesan 450 m² Andesit Honed & Relief Ukiran' }
  ];

  let orderIdx = 0;

  function showToast() {
    const data = sampleOrders[orderIdx];
    document.getElementById('toastName').textContent = data.name + ' (' + data.city + ')';
    document.getElementById('toastDetail').textContent = data.detail;

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);

    orderIdx = (orderIdx + 1) % sampleOrders.length;
  }

  // First toast after 5s, then every 14s
  setTimeout(() => {
    showToast();
    setInterval(showToast, 14000);
  }, 5000);
}
