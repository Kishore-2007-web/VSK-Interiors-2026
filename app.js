/* VSK Interiors - Interactive Application Script */
document.addEventListener('DOMContentLoaded', () => {

  // --- Hero Background Slideshow (Ken Burns + Preloaded Crossfade) ---
  (() => {
    const heroSection = document.getElementById('hero-section');
    const slideshow = document.getElementById('hero-slideshow');
    if (!heroSection || !slideshow) return;

    const slides = Array.from(slideshow.querySelectorAll('.hero-slide'));
    if (slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const imgWidth = window.innerWidth < 768 ? 1080 : 1920;
    const heroImages = [
      `https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=${imgWidth}&q=80`, // Luxury living room
      `https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=${imgWidth}&q=80`, // Modern modular kitchen
      `https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=${imgWidth}&q=80`, // Elegant bedroom
      `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=${imgWidth}&q=80`, // Contemporary commercial interior
      `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=${imgWidth}&q=80`  // Premium interior design space
    ];

    let currentIndex = 0;
    let activeLayer = 0;
    let timerId = null;
    let isHeroVisible = true;
    const loadedCache = new Set([heroImages[0]]);

    const preloadImage = (url) => new Promise((resolve) => {
      if (loadedCache.has(url)) {
        resolve(true);
        return;
      }
      const img = new Image();
      img.onload = () => {
        loadedCache.add(url);
        resolve(true);
      };
      img.onerror = () => resolve(false);
      img.src = url;
    });

    const advanceSlide = async () => {
      if (!isHeroVisible || document.hidden) return;

      let nextIndex = (currentIndex + 1) % heroImages.length;
      let attempts = 0;
      let ready = await preloadImage(heroImages[nextIndex]);

      while (!ready && attempts < heroImages.length - 1) {
        attempts++;
        nextIndex = (nextIndex + 1) % heroImages.length;
        ready = await preloadImage(heroImages[nextIndex]);
      }

      if (!ready || !isHeroVisible || document.hidden) return;

      const nextLayer = activeLayer === 0 ? 1 : 0;
      const incoming = slides[nextLayer];
      const outgoing = slides[activeLayer];
      const kbClass = nextIndex % 2 === 0 ? 'hero-kb-a' : 'hero-kb-b';

      incoming.style.backgroundImage = `url('${heroImages[nextIndex]}')`;
      incoming.classList.remove('hero-kb-a', 'hero-kb-b');
      void incoming.offsetWidth; // Restart Ken Burns cleanly on hidden layer
      incoming.classList.add(kbClass, 'is-active');
      outgoing.classList.remove('is-active');

      currentIndex = nextIndex;
      activeLayer = nextLayer;

      // Preload one slide ahead in background
      const upcomingIndex = (currentIndex + 1) % heroImages.length;
      preloadImage(heroImages[upcomingIndex]);
    };

    const startSlideshow = () => {
      if (timerId !== null || document.hidden || !isHeroVisible) return;
      timerId = setInterval(advanceSlide, 5500);
    };

    const stopSlideshow = () => {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    // Preload slide 2 early so first transition is seamless
    preloadImage(heroImages[1]);

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isHeroVisible = entry.isIntersecting;
          if (isHeroVisible) startSlideshow();
          else stopSlideshow();
        });
      }, { threshold: 0.05 });
      heroObserver.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopSlideshow();
      else if (isHeroVisible) startSlideshow();
    });

    startSlideshow();
  })();

  // --- Portfolio Data Store with Real Project List & Fallbacks ---
  const portfolioData = [
    // --- Unsplash Curated Highlights ---
    {
      id: 1,
      title: "Luxury Acrylic Modular Kitchen",
      category: "Modular Kitchen",
      year: "2024",
      location: "Ambattur OT, Chennai",
      img: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=1200&q=80",
      fallback: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=1200&q=80",
      desc: "Custom high-gloss acrylic finish modular kitchen featuring Hafele tandem boxes, quartz countertop, and integrated pantry unit."
    },
    {
      id: 2,
      title: "Contemporary Minimalist Living Room",
      category: "Living Room",
      year: "2024",
      location: "Anna Nagar, Chennai",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
      fallback: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
      desc: "Sleek wooden panelling TV unit with ambient cove lighting, marble floor accents, and custom plush sectional sofa seating."
    },
    {
      id: 3,
      title: "Elegant Hall Interior & Dining",
      category: "Living Room",
      year: "2023",
      location: "Padi, Chennai",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      fallback: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      desc: "Custom fluted glass crockery cabinet with golden metallic trim, stone-top 6 seater dining set, and pendant light chandelier."
    },
    {
      id: 4,
      title: "Compact WFH Executive Office",
      category: "Home Office",
      year: "2023",
      location: "Korattur, Chennai",
      img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
      fallback: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
      desc: "Ergonomic work desk setup with hidden cable channels, floating bookshelves, and acoustic slate wall backdrop."
    },
    {
      id: 5,
      title: "Contemporary Walk-In Closet",
      category: "Wardrobe",
      year: "2023",
      location: "Velachery, Chennai",
      img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&q=80",
      fallback: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&q=80",
      desc: "Open luxury wardrobe island with velvet ring trays, bronze glass doors, and soft close Blum draw sliders."
    },

    // --- Real VSK Client Project Photos (port-proj/) ---
    {
      id: 6,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2022",
      location: "Ambattur, Chennai",
      img: "port-proj/IMG-20251013-WA0001.jpg",
      fallback: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      desc: "Bespoke modular kitchen with soft-close tandem boxes and durable BWR marine plywood structure."
    },
    {
      id: 7,
      title: "Luxury Hall",
      category: "Living Room",
      year: "2020",
      location: "Ambattur, Chennai",
      img: "port-proj/IMG-20251013-WA0002.jpg",
      fallback: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      desc: "Spacious living hall panelling with integrated ambient profile lighting."
    },
    {
      id: 8,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Ambattur, Chennai",
      img: "port-proj/IMG-20251013-WA0003.jpg",
      fallback: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      desc: "High-gloss laminated modular kitchen cabinets with quartz stone countertop."
    },
    {
      id: 9,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Anna Nagar, Chennai",
      img: "port-proj/IMG-20251013-WA0004.jpg",
      fallback: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80",
      desc: "Modern parallel kitchen layout featuring smart corner storage solutions."
    },
    {
      id: 10,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Mogappair, Chennai",
      img: "port-proj/IMG-20251013-WA0005.jpg",
      fallback: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      desc: "Compact modular kitchen designed for maximum efficiency and storage."
    },
    {
      id: 11,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Korattur, Chennai",
      img: "port-proj/IMG-20251013-WA0006.jpg",
      fallback: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      desc: "L-shaped kitchen layout with premium soft-close hardware."
    },
    {
      id: 12,
      title: "Classy Wardrobe",
      category: "Wardrobe",
      year: "2020",
      location: "Ambattur OT, Chennai",
      img: "port-proj/IMG-20251013-WA0007.jpg",
      fallback: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
      desc: "Floor-to-ceiling wardrobe with dedicated locker and drawer organization."
    },
    {
      id: 13,
      title: "Stylish Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Padi, Chennai",
      img: "port-proj/IMG-20251013-WA0008.jpg",
      fallback: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80",
      desc: "Stylish two-tone laminate kitchen with anti-scratch surfaces."
    },
    {
      id: 14,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Avadi, Chennai",
      img: "port-proj/IMG-20251013-WA0009.jpg",
      fallback: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      desc: "Modern modular setup with integrated chimney cavity and pantry unit."
    },
    {
      id: 15,
      title: "Classy Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Ambattur, Chennai",
      img: "port-proj/IMG-20251013-WA0010.jpg",
      fallback: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      desc: "Classy acrylic finish kitchen cabinets with under-cabinet LED strips."
    },
    {
      id: 16,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Mogappair West, Chennai",
      img: "port-proj/IMG-20251013-WA0011.jpg",
      fallback: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80",
      desc: "Ergonomic work triangle kitchen layout."
    },
    {
      id: 17,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Velachery, Chennai",
      img: "port-proj/IMG-20251013-WA0012.jpg",
      fallback: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      desc: "Waterproof BWR marine plywood modular kitchen."
    },
    {
      id: 18,
      title: "Classy Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Anna Nagar, Chennai",
      img: "port-proj/IMG-20251013-WA0013.jpg",
      fallback: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      desc: "Custom high-gloss modular kitchen cabinetry."
    },
    {
      id: 19,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Ambattur Industrial Estate, Chennai",
      img: "port-proj/IMG-20251013-WA0014.jpg",
      fallback: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80",
      desc: "Smart modular kitchen with pull-out spice racks."
    },
    {
      id: 20,
      title: "Modular Kitchen",
      category: "Modular Kitchen",
      year: "2020",
      location: "Korattur, Chennai",
      img: "port-proj/IMG-20251013-WA0016.jpg",
      fallback: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      desc: "Durable marine plywood kitchen with soft-close tandem drawers."
    },
    {
      id: 21,
      title: "Stylish Bed",
      category: "Bedroom",
      year: "2022",
      location: "Ambattur, Chennai",
      img: "port-proj/IMG-20251013-WA0017.jpg",
      fallback: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
      desc: "Custom upholstered bedframe with integrated side tables."
    },
    {
      id: 22,
      title: "Modern Bed",
      category: "Bedroom",
      year: "2022",
      location: "Padi, Chennai",
      img: "port-proj/IMG-20251013-WA0018.jpg",
      fallback: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      desc: "Hydraulic storage bedframe with wooden slat backwall."
    },
    {
      id: 23,
      title: "Stylish Bed",
      category: "Bedroom",
      year: "2022",
      location: "Mogappair, Chennai",
      img: "port-proj/IMG-20251013-WA0020.jpg",
      fallback: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
      desc: "Contemporary bedroom backwall with warm accent lighting."
    },
    {
      id: 24,
      title: "Stylish Bed",
      category: "Bedroom",
      year: "2022",
      location: "Anna Nagar, Chennai",
      img: "port-proj/IMG-20251013-WA0021.jpg",
      fallback: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      desc: "Minimalist master bedroom suite with study table."
    },
    {
      id: 25,
      title: "Stylish Wardrobes",
      category: "Wardrobe",
      year: "2020",
      location: "Ambattur OT, Chennai",
      img: "port-proj/IMG-20251013-WA0022.jpg",
      fallback: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
      desc: "Custom sliding wardrobe with mirror door panel."
    },
    {
      id: 26,
      title: "Stylish Wardrobes",
      category: "Wardrobe",
      year: "2021",
      location: "Avadi, Chennai",
      img: "port-proj/IMG-20251013-WA0023.jpg",
      fallback: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
      desc: "Spacious dual wardrobe set with top loft storage."
    },
    {
      id: 27,
      title: "Stylish Bedroom",
      category: "Bedroom",
      year: "2021",
      location: "Korattur, Chennai",
      img: "port-proj/IMG-20251013-WA0024.jpg",
      fallback: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
      desc: "Complete bedroom transformation with study nook and wardrobe."
    }
  ];

  // --- Services Specifications Store ---
  const serviceSpecs = {
    "Modular Kitchen": {
      title: "Modular Kitchen Solutions",
      materials: "100% Waterproof BWR Plywood / HDMR",
      hardware: "Hettich / Hafele Soft-Close Tandem Boxes",
      finishOptions: "High-Gloss Acrylic, Lacquered Glass, Textured Laminate",
      warranty: "10 Years Replacement Warranty",
      timeline: "25 - 35 Days",
      highlights: ["Ergonomic Work Triangle Layout", "Corner Carousel & Spice Pullouts", "Granite / Quartz Stone Countertops"]
    },
    "Wardrobes": {
      title: "Custom Built Wardrobes",
      materials: "BWR Grade Marine Plywood",
      hardware: "Ebco / Hettich Top-Line Sliding Systems",
      finishOptions: "Laminate, PU Paint, Tinted Glass with Aluminum Profile",
      warranty: "10 Years Structural Warranty",
      timeline: "20 - 30 Days",
      highlights: ["Floor-to-Ceiling Max Storage", "Integrated Concealed LED Strip Lights", "Dedicated Lockers & Shoe Racks"]
    },
    "Living Room": {
      title: "Living Room & Entertainment Units",
      materials: "Calibrated Plywood & Charcoal Panels",
      hardware: "Concealed Push-to-Open Latches & Heavy Duty Brackets",
      finishOptions: "Veneer, Italian Marble Panelling, Fluted Louvers",
      warranty: "10 Years Warranty",
      timeline: "20 - 25 Days",
      highlights: ["Custom TV Backdrop Walls", "False Ceiling & Profile Lighting", "Custom Shoe Racks & Partition Screens"]
    },
    "Bedroom": {
      title: "Bedroom Design & Furniture",
      materials: "Commercial Plywood & Solid Teak Elements",
      hardware: "Hydraulic Bed Lifts & Soft-Close Hinges",
      finishOptions: "Upholstered Velvet Cushioning, Matte Laminate",
      warranty: "10 Years Warranty",
      timeline: "25 - 30 Days",
      highlights: ["Hydraulic Storage Bedframes", "Study Nooks & Dressing Mirrors", "Acoustic Wall Panels"]
    },
    "Home Office": {
      title: "Ergonomic Home Workspaces",
      materials: "High-Density Fiber Board & Steel Frames",
      hardware: "Wire Managers, Grommets & Monitor Arms",
      finishOptions: "Anti-Scratch Laminate & Matte Epoxy Coating",
      warranty: "5 Years Warranty",
      timeline: "15 - 20 Days",
      highlights: ["Concealed Cable Routing", "Modular Wall Shelf Racks", "Ergonomic Desk Heights"]
    },
    "Full Home Interior": {
      title: "Turnkey Full Home Interior",
      materials: "100% Tested BWR Plywood, Teak Wood, Quartz",
      hardware: "Premium European Fittings (Blum / Hafele)",
      finishOptions: "Complete End-to-End Customized Theme",
      warranty: "10 Years Comprehensive Warranty",
      timeline: "45 Days On-Time Delivery Guarantee",
      highlights: ["3D Photorealistic Renderings", "Dedicated Site Project Manager", "Post-Handover Deep Cleaning"]
    }
  };

  // --- Mobile Drawer Menu ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
      });
    });
  }

  // --- Toast Notification Engine ---
  window.showToast = function (message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    toast.innerHTML = `<span class="font-bold text-lg">${icon}</span> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // --- Portfolio Carousel & Filter logic ---
  const portfolioCarousel = document.getElementById('portfolio-carousel');
  const scrollLeftBtn = document.getElementById('scroll-left');
  const scrollRightBtn = document.getElementById('scroll-right');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (portfolioCarousel) {
    // Populate Portfolio Items
    function renderPortfolio(filter = 'All') {
      portfolioCarousel.innerHTML = '';
      const items = filter === 'All' ? portfolioData : portfolioData.filter(item => item.category === filter);

      if (items.length === 0) {
        portfolioCarousel.innerHTML = `<div class="p-8 text-center text-text-secondary w-full">No projects found for this category.</div>`;
        return;
      }

      items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'portfolio-card flex-shrink-0 w-80 cursor-pointer group';
        card.setAttribute('data-id', item.id);
        card.innerHTML = `
          <div class="relative overflow-hidden rounded-2xl shadow-xl transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
            <img src="${item.img}" alt="${item.title}" class="h-96 w-full object-cover transition duration-500 group-hover:scale-105" onerror="this.onerror=null; this.src='${item.fallback}';">
            <div class="absolute inset-0 bg-gradient-to-t from-deep-black/90 via-deep-black/30 to-transparent flex items-end">
              <div class="p-6 text-white w-full">
                <span class="inline-block px-3 py-1 bg-walnut/85 backdrop-blur-md text-ivory text-xs font-semibold rounded-full mb-2">${item.category} • ${item.year}</span>
                <p class="font-bold text-xl heading-font group-hover:text-muted-gold transition">${item.title}</p>
                <p class="text-soft-grey text-xs mt-1 flex justify-between items-center">
                  <span>${item.location}</span>
                  <span class="text-muted-gold font-semibold">View Details →</span>
                </p>
              </div>
            </div>
          </div>
        `;

        card.addEventListener('click', () => openLightbox(item));
        portfolioCarousel.appendChild(card);
      });
    }

    renderPortfolio();

    // Scroll Controls
    if (scrollLeftBtn && scrollRightBtn) {
      scrollLeftBtn.addEventListener('click', () => {
        portfolioCarousel.scrollBy({ left: -340, behavior: 'smooth' });
      });
      scrollRightBtn.addEventListener('click', () => {
        portfolioCarousel.scrollBy({ left: 340, behavior: 'smooth' });
      });
    }

    // Filter Buttons
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.add('vsk-btn--inactive');
          b.classList.remove('shadow');
        });
        btn.classList.remove('vsk-btn--inactive');
        btn.classList.add('shadow');
        renderPortfolio(btn.getAttribute('data-filter'));
      });
    });
  }

  // --- Lightbox Modal ---
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxLocation = document.getElementById('lightbox-location');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxEnquireBtn = document.getElementById('lightbox-enquire-btn');

  function openLightbox(item) {
    if (!lightboxModal) return;
    lightboxImage.src = item.img;
    lightboxImage.onerror = () => { lightboxImage.src = item.fallback; };
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxLocation.textContent = `${item.location} (${item.year})`;
    lightboxDesc.textContent = item.desc;

    lightboxEnquireBtn.href = `https://wa.me/918838635463?text=Hi%20VSK%20Interiors%2C%20I'm%20interested%20in%20a%20design%20similar%20to%20"${encodeURIComponent(item.title)}"`;

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // --- Service Specification Modals ---
  const serviceCards = document.querySelectorAll('.service-card-clickable');
  const serviceModal = document.getElementById('service-modal');
  const serviceModalTitle = document.getElementById('service-modal-title');
  const serviceModalMaterials = document.getElementById('service-modal-materials');
  const serviceModalHardware = document.getElementById('service-modal-hardware');
  const serviceModalFinishes = document.getElementById('service-modal-finishes');
  const serviceModalWarranty = document.getElementById('service-modal-warranty');
  const serviceModalTimeline = document.getElementById('service-modal-timeline');
  const serviceModalHighlights = document.getElementById('service-modal-highlights');
  const serviceModalClose = document.getElementById('service-modal-close');

  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.getAttribute('data-service-name');
      const specs = serviceSpecs[name];
      if (!specs || !serviceModal) return;

      serviceModalTitle.textContent = specs.title;
      serviceModalMaterials.textContent = specs.materials;
      serviceModalHardware.textContent = specs.hardware;
      serviceModalFinishes.textContent = specs.finishOptions;
      serviceModalWarranty.textContent = specs.warranty;
      serviceModalTimeline.textContent = specs.timeline;

      serviceModalHighlights.innerHTML = specs.highlights.map(h => `<li class="flex items-center text-charcoal"><span class="text-walnut mr-2 font-bold">✓</span> ${h}</li>`).join('');

      serviceModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (serviceModalClose) {
    serviceModalClose.addEventListener('click', () => {
      serviceModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        serviceModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }


  // --- Interactive Before/After Slider ---
  const baContainer = document.getElementById('ba-container');
  const baOverlay = document.getElementById('ba-overlay');
  const baHandle = document.getElementById('ba-handle');

  if (baContainer && baOverlay && baHandle) {
    let isDragging = false;

    function moveSlider(x) {
      const rect = baContainer.getBoundingClientRect();
      let position = x - rect.left;
      if (position < 0) position = 0;
      if (position > rect.width) position = rect.width;

      const percentage = (position / rect.width) * 100;
      baOverlay.style.width = `${percentage}%`;
      baHandle.style.left = `${percentage}%`;
    }

    baHandle.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });

    // Touch Support
    baHandle.addEventListener('touchstart', () => isDragging = true);
    window.addEventListener('touchend', () => isDragging = false);
    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      moveSlider(e.touches[0].clientX);
    });
  }

  // --- Contact Form Submission ---
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !phone || !email || !service) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      const submitBtnLabel = submitBtn.querySelector('.vsk-btn__label') || submitBtn;

      // Button Sending State
      submitBtn.disabled = true;
      submitBtnLabel.innerHTML = `<span class="spinner"></span> Sending Enquiry...`;

      try {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('phone', phone);
        formData.append('email', email);
        formData.append('service', service);
        formData.append('message', message || 'No additional message provided');
        formData.append('_subject', `New Enquiry from ${name} - ${service} (VSK Interiors)`);
        formData.append('_template', 'table');
        formData.append('_captcha', 'false');

        const response = await fetch('https://formsubmit.co/ajax/vskinteriorambt@gmail.com', {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
              body: formData
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === 'false' || result.success === false) {
          throw new Error(result.message || 'Unable to send enquiry.');
        }

        submitBtnLabel.innerHTML = `✓ Enquiry Sent!`;
        submitBtn.classList.remove('vsk-btn');
        submitBtn.classList.add('bg-emerald-600', 'text-white');

        showToast(`Thank you ${name}! Your consultation request has been sent. Our team will contact you at ${phone} within 24 hours.`, 'success');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtnLabel.innerHTML = `Submit Enquiry`;
          submitBtn.classList.remove('bg-emerald-600', 'text-white');
          submitBtn.classList.add('vsk-btn');
    }, 2500);
  } catch (err) {
    console.warn('FormSubmit AJAX blocked (likely CORS or unactivated form on localhost), falling back to standard POST:', err);
    contactForm.submit();
  }
});
  }

// --- WhatsApp Quick Chat Floating Widget ---
const whatsappFloat = document.getElementById('whatsapp-float');
const whatsappPopupCard = document.getElementById('whatsapp-popup-card');
const whatsappCardClose = document.getElementById('whatsapp-card-close');

if (whatsappFloat) {
  whatsappFloat.addEventListener('click', () => {
    if (whatsappPopupCard) {
      whatsappPopupCard.classList.toggle('hidden');
    }
  });

  if (whatsappCardClose) {
    whatsappCardClose.addEventListener('click', () => {
      whatsappPopupCard.classList.add('hidden');
    });
  }
}

// Auto counter animation on scroll into view
const counterElements = document.querySelectorAll('.counter-val');
let animatedCounters = false;

function checkCounters() {
  if (animatedCounters) return;
  const heroSection = document.getElementById('hero-stats');
  if (!heroSection) return;

  const rect = heroSection.getBoundingClientRect();
  if (rect.top <= window.innerHeight && rect.bottom >= 0) {
    animatedCounters = true;
    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'));
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const increment = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 30);
    });
  }
}

window.addEventListener('scroll', checkCounters);
checkCounters();

// --- Why Choose VSK Interiors Entrance & 180+ Counter ---
const whyUsSection = document.getElementById('why-us');
const whyUsCounter = document.getElementById('why-us-counter');

if (whyUsSection) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let whyUsAnimated = false;

  const animateWhyUsCounter = () => {
    if (!whyUsCounter) return;
    const target = parseInt(whyUsCounter.getAttribute('data-target'), 10) || 180;
    if (prefersReducedMotion) {
      whyUsCounter.textContent = target;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    whyUsCounter.textContent = '0';

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      whyUsCounter.textContent = Math.round(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        whyUsCounter.textContent = target;
      }
    };

    requestAnimationFrame(step);
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    whyUsSection.classList.add('why-us-visible');
    animateWhyUsCounter();
  } else {
    whyUsSection.classList.add('why-us-ready');

    const whyUsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !whyUsAnimated) {
          whyUsAnimated = true;
          whyUsSection.classList.add('why-us-visible');
          animateWhyUsCounter();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    whyUsObserver.observe(whyUsSection);
  }
}

// --- Reusable 3D Floating Butterfly Background (Three.js) ---
function initButterflyBackground(sectionId, canvasId, { desktopCount = 33, mobileCount = 20, yRange = 3.2 } = {}) {
  const section = document.getElementById(sectionId);
  const canvas = document.getElementById(canvasId);
  if (!section || !canvas || typeof THREE === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    });
  } catch (e) {
    return;
  }

  const isMobile = window.innerWidth < 768;
  const butterflyCount = isMobile ? mobileCount : desktopCount;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.set(0, 0, 9);

  // Warm Walnut & Muted Gold Lighting
  const ambientLight = new THREE.AmbientLight(0xF3EFE7, 0.75);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xC5A47E, 1.15);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const fillLight = new THREE.PointLight(0xA17C5A, 0.95, 18);
  fillLight.position.set(-4, -2, 4);
  scene.add(fillLight);

  // Stylized Lightweight Wing Geometry (Right wing in XZ plane, mirrored for left)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.12);
  wingShape.bezierCurveTo(0.18, 0.28, 0.36, 0.24, 0.34, 0.04);
  wingShape.bezierCurveTo(0.32, -0.04, 0.22, -0.06, 0.14, -0.05);
  wingShape.bezierCurveTo(0.24, -0.1, 0.26, -0.24, 0.14, -0.28);
  wingShape.bezierCurveTo(0.06, -0.3, 0.02, -0.2, 0, -0.1);
  wingShape.closePath();

  const wingGeo = new THREE.ShapeGeometry(wingShape, 6);
  wingGeo.rotateX(-Math.PI / 2);

  const bodyGeo = new THREE.CylinderGeometry(0.014, 0.009, 0.24, 6);
  bodyGeo.rotateX(Math.PI / 2);

  const walnutMat = new THREE.MeshStandardMaterial({
    color: 0xA17C5A,
    emissive: 0x3A281A,
    emissiveIntensity: 0.25,
    roughness: 0.45,
    metalness: 0.35,
    transparent: true,
    opacity: 0.74,
    side: THREE.DoubleSide
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xC5A47E,
    emissive: 0x4A3721,
    emissiveIntensity: 0.25,
    roughness: 0.38,
    metalness: 0.45,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide
  });

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x35332F,
    roughness: 0.6,
    metalness: 0.2,
    transparent: true,
    opacity: 0.85
  });

  const butterflies = [];
  for (let i = 0; i < butterflyCount; i++) {
    const root = new THREE.Group();
    const wingMat = i % 2 === 0 ? goldMat : walnutMat;

    const body = new THREE.Mesh(bodyGeo, bodyMat);
    root.add(body);

    const rightPivot = new THREE.Group();
    const rightWing = new THREE.Mesh(wingGeo, wingMat);
    rightPivot.add(rightWing);
    root.add(rightPivot);

    const leftPivot = new THREE.Group();
    const leftWing = new THREE.Mesh(wingGeo, wingMat);
    leftWing.scale.x = -1;
    leftPivot.add(leftWing);
    root.add(leftPivot);

    const scale = 0.35 + Math.random() * 0.3;
    root.scale.setScalar(scale);

    const xRange = isMobile ? 4.2 : 7.5;
    root.position.set(
      (Math.random() - 0.5) * xRange * 2,
      (Math.random() - 0.5) * yRange * 2,
      (Math.random() - 0.5) * 3.5 - 0.5
    );

    scene.add(root);
    butterflies.push({
      root,
      leftPivot,
      rightPivot,
      baseY: root.position.y,
      phase: Math.random() * Math.PI * 2,
      flapSpeed: 4.5 + Math.random() * 2.4,
      vx: (Math.random() * 0.22 + 0.12) * (Math.random() < 0.5 ? 1 : -1),
      bobSpeed: 0.6 + Math.random() * 0.6,
      bobAmp: 0.22 + Math.random() * 0.28,
      xLimit: xRange + 1.2
    });
  }

  const updateSize = () => {
    const width = section.clientWidth || 1;
    const height = section.clientHeight || 1;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  updateSize();

  let resizeObserver = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(section);
  } else {
    window.addEventListener('resize', updateSize);
  }

  let rafId = null;
  let isInViewport = false;
  let lastTime = performance.now();

  const renderFrame = (now) => {
    if (!isInViewport || document.hidden) {
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now * 0.001;

    for (let i = 0; i < butterflies.length; i++) {
      const b = butterflies[i];
      const flap = Math.sin(t * b.flapSpeed + b.phase) * 0.68 + 0.15;
      b.rightPivot.rotation.z = flap;
      b.leftPivot.rotation.z = -flap;

      b.root.position.x += b.vx * dt;
      b.root.position.y = b.baseY + Math.sin(t * b.bobSpeed + b.phase) * b.bobAmp;

      // Gentle heading aligned with horizontal drift
      const targetYaw = b.vx > 0 ? Math.PI * 0.35 : -Math.PI * 0.35;
      b.root.rotation.y = targetYaw + Math.sin(t * 0.5 + b.phase) * 0.18;
      b.root.rotation.x = 0.25 + Math.cos(t * b.bobSpeed + b.phase) * 0.08;

      if (b.root.position.x > b.xLimit) b.root.position.x = -b.xLimit;
      if (b.root.position.x < -b.xLimit) b.root.position.x = b.xLimit;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  };

  const startLoop = () => {
    if (rafId !== null || document.hidden) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(renderFrame);
  };

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      stopLoop();
    } else if (isInViewport) {
      startLoop();
    }
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);

  let vpObserver = null;
  if ('IntersectionObserver' in window) {
    vpObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isInViewport = entry.isIntersecting;
        if (isInViewport) {
          startLoop();
        } else {
          stopLoop();
        }
      });
    }, { threshold: 0.02 });
    vpObserver.observe(section);
  } else {
    isInViewport = true;
    startLoop();
  }

  const cleanup = () => {
    stopLoop();
    if (vpObserver) vpObserver.disconnect();
    if (resizeObserver) resizeObserver.disconnect();
    else window.removeEventListener('resize', updateSize);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    wingGeo.dispose();
    bodyGeo.dispose();
    walnutMat.dispose();
    goldMat.dispose();
    bodyMat.dispose();
    renderer.dispose();
  };
  window.addEventListener('pagehide', cleanup, { once: true });
}

initButterflyBackground('why-us', 'why-us-butterfly-canvas', { desktopCount: 33, mobileCount: 20, yRange: 3.2 });
initButterflyBackground('materials', 'materials-butterfly-canvas', { desktopCount: 22, mobileCount: 12, yRange: 4.2 });

// --- Accessible FAQ Accordion & Scroll Reveal ---
const faqSection = document.getElementById('faq');
const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));

if (faqSection && faqTriggers.length > 0) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closePanel = (trigger) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);
    const item = trigger.closest('.faq-item');
    trigger.setAttribute('aria-expanded', 'false');
    if (item) item.classList.remove('is-open');
    if (!panel) return;

    panel.setAttribute('data-open', 'false');
    if (prefersReducedMotion) {
      panel.hidden = true;
      return;
    }

    const onEnd = (e) => {
      if (e.propertyName === 'grid-template-rows' && panel.getAttribute('data-open') === 'false') {
        panel.hidden = true;
        panel.removeEventListener('transitionend', onEnd);
      }
    };
    panel.addEventListener('transitionend', onEnd);
  };

  const openPanel = (trigger) => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);
    const item = trigger.closest('.faq-item');
    trigger.setAttribute('aria-expanded', 'true');
    if (item) item.classList.add('is-open');
    if (!panel) return;

    panel.hidden = false;
    requestAnimationFrame(() => {
      panel.setAttribute('data-open', 'true');
    });
  };

  faqTriggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      faqTriggers.forEach(other => {
        if (other !== trigger && other.getAttribute('aria-expanded') === 'true') {
          closePanel(other);
        }
      });
      if (isExpanded) {
        closePanel(trigger);
      } else {
        openPanel(trigger);
      }
    });

    // Keyboard navigation (ArrowDown, ArrowUp, Home, End)
    trigger.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowDown') nextIndex = (index + 1) % faqTriggers.length;
      else if (e.key === 'ArrowUp') nextIndex = (index - 1 + faqTriggers.length) % faqTriggers.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = faqTriggers.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        faqTriggers[nextIndex].focus();
      }
    });
  });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    faqSection.classList.add('faq-visible');
  } else {
    faqSection.classList.add('faq-ready');
    const faqObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          faqSection.classList.add('faq-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    faqObserver.observe(faqSection);
  }
}

// --- Material & Finish Explorer Guide Tab Filter & Modal ---
const materialTabBtns = document.querySelectorAll('.material-tab-btn');
const materialCards = document.querySelectorAll('.material-card');

if (materialTabBtns.length > 0 && materialCards.length > 0) {
  materialTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-mat-category');

      materialTabBtns.forEach(b => {
        b.classList.add('vsk-btn--inactive');
        b.classList.remove('active', 'shadow-lg');
      });

      btn.classList.remove('vsk-btn--inactive');
      btn.classList.add('active', 'shadow-lg');

      materialCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Material Spec Modal Logic
const matDetailBtns = document.querySelectorAll('.mat-detail-btn');
const matSpecModal = document.getElementById('mat-spec-modal');
const matSpecTitle = document.getElementById('mat-spec-title');
const matSpecDesc = document.getElementById('mat-spec-desc');
const matSpecList = document.getElementById('mat-spec-list');
const matSpecClose = document.getElementById('mat-spec-close');
const matSpecWaBtn = document.getElementById('mat-spec-wa-btn');

matDetailBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const title = btn.getAttribute('data-title');
    const desc = btn.getAttribute('data-desc');
    const specsRaw = btn.getAttribute('data-specs') || '';

    if (!matSpecModal) return;

    matSpecTitle.textContent = title;
    matSpecDesc.textContent = desc;

    const specs = specsRaw.split('|').filter(s => s.trim() !== '');
    matSpecList.innerHTML = specs.map(s => `
        <li class="flex items-start gap-2 bg-dark-stone p-2.5 rounded-lg border border-sand-beige/20">
          <span class="text-muted-gold font-bold">✓</span>
          <span class="text-soft-grey">${s.trim()}</span>
        </li>
      `).join('');

    if (matSpecWaBtn) {
      matSpecWaBtn.href = `https://wa.me/918838635463?text=Hi%20VSK%20Interiors%2C%20I'm%20interested%20in%20learning%20more%20about%20your%20${encodeURIComponent(title)}%20specifications.`;
    }

    matSpecModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

if (matSpecClose) {
  matSpecClose.addEventListener('click', () => {
    if (matSpecModal) matSpecModal.classList.remove('active');
    document.body.style.overflow = '';
  });
}

if (matSpecModal) {
  matSpecModal.addEventListener('click', (e) => {
    if (e.target === matSpecModal) {
      matSpecModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// --- Google Reviews Carousel ---
const reviewsCarousel = document.getElementById('reviews-carousel');
if (reviewsCarousel) {
  const googleMapsUrl = 'https://maps.app.goo.gl/tFR2idLF5qcrRpMh6';
  const googleReviews = [
    {
      name: 'Ram Thulasi',
      initials: 'RT',
      rating: 5,
      text: 'I had a great experience with this interior company. The team understood my ideas and designed my space beautifully. The quality of work and finishing was excellent, and I would definitely recommend them.'
    },
    {
      name: 'Man King',
      initials: 'MK',
      rating: 5,
      text: 'The service provided by this interior company was very impressive. They listened to my requirements and gave useful suggestions for better design. The work was neat, and the space now looks amazing.'
    },
    {
      name: 'Akash Kana',
      initials: 'AK',
      rating: 5,
      text: 'I am very happy with their interior design. They understood our ideas and made our home look beautiful. Good service and friendly staff.'
    },
    {
      name: 'Mohan Basker',
      initials: 'MB',
      rating: 5,
      text: 'Very professional service from start to finish. They completed the work on time and maintained great quality. The staff were friendly and always ready to help. Totally satisfied'
    },
    {
      name: 'Kishor Nithik',
      initials: 'KN',
      rating: 5,
      text: 'Excellent workmanship and attention to detail. They kept me updated throughout the project and delivered exactly what they promised. I would definitely choose them again'
    },
    {
      name: 'Karthik K',
      initials: 'KK',
      rating: 5,
      text: 'Amazing experience with this interior company. They understood our requirements and delivered a beautiful design.'
    },
    {
      name: 'Kiran Kiran',
      initials: 'KK',
      rating: 5,
      text: 'great design and good approach to customer and supportable prices'
    },
    {
      name: 'Doughlas Doughlas',
      initials: 'DD',
      rating: 4,
      text: "It's good and quality and nice"
    },
    {
      name: 'Dinesh P',
      initials: 'DP',
      rating: 5,
      text: 'Great experience with them'
    },
    {
      name: 'Akash Prabhu',
      initials: 'AP',
      rating: 4,
      text: 'Great designs!'
    },
    {
      name: 'Madhurendhar',
      initials: 'M',
      rating: 5,
      text: 'Best work and perfect finish'
    }
  ];

  reviewsCarousel.innerHTML = googleReviews.map((review) => {
    const stars = Array.from({ length: 5 }, (_, i) =>
      `<span class="${i < review.rating ? 'text-walnut' : 'text-sand-beige'}">★</span>`
    ).join('');
    return `
        <article class="flex-none w-[280px] sm:w-[300px] bg-white rounded-md p-6 shadow-sm border border-sand-beige/60 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-11 h-11 rounded-full bg-ivory text-charcoal font-semibold text-sm flex items-center justify-center flex-shrink-0">
                ${review.initials}
              </div>
              <div class="min-w-0">
                <h4 class="font-semibold text-charcoal text-sm truncate">${review.name}</h4>
                <div class="flex items-center gap-0.5 text-sm leading-none mt-1">${stars}</div>
              </div>
            </div>
            <p class="text-text-secondary text-sm leading-relaxed line-clamp-4">${review.text}</p>
          </div>
          <a href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer"
            class="mt-4 text-xs font-medium text-charcoal underline hover:text-walnut transition w-fit">
            View more
          </a>
        </article>
      `;
  }).join('');

  const reviewsPrev = document.getElementById('reviews-prev');
  const reviewsNext = document.getElementById('reviews-next');
  if (reviewsPrev) {
    reviewsPrev.addEventListener('click', () => {
      reviewsCarousel.scrollBy({ left: -320, behavior: 'smooth' });
    });
  }
  if (reviewsNext) {
    reviewsNext.addEventListener('click', () => {
      reviewsCarousel.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }
}
});