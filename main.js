/* ==========================================================================
   Charcoal Fine Dining — Interactive Client Script
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  const WHATSAPP_NUMBER = '919336929765';

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('main-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 36);
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  const setDrawerOpen = (open) => {
    if (!menuToggle || !mobileDrawer || !header) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
    header.classList.toggle('drawer-open', open);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Reservation Bar (Date, Guest Stepper & WhatsApp Handoff)
     ------------------------------------------------------------------------ */
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const isoToday = `${yyyy}-${mm}-${dd}`;
    dateInput.value = isoToday;
    dateInput.min = isoToday;
  }

  const guestTrigger = document.getElementById('guest-trigger');
  const guestPopover = document.getElementById('guest-popover');
  const guestSummary = document.getElementById('guest-summary');
  const adultsCountEl = document.getElementById('adults-count');
  const childrenCountEl = document.getElementById('children-count');
  const guestDoneBtn = document.getElementById('guest-done');

  const guestState = { adults: 2, children: 0 };

  const syncGuestDisplay = () => {
    if (adultsCountEl) adultsCountEl.textContent = String(guestState.adults);
    if (childrenCountEl) childrenCountEl.textContent = String(guestState.children);
    if (guestSummary) {
      const adultWord = guestState.adults === 1 ? 'Adult' : 'Adults';
      const childWord = guestState.children === 1 ? 'Child' : 'Children';
      guestSummary.textContent = `${guestState.adults} ${adultWord}, ${guestState.children} ${childWord}`;
    }
  };

  const setPopoverOpen = (open) => {
    if (!guestTrigger || !guestPopover) return;
    guestTrigger.setAttribute('aria-expanded', String(open));
    guestPopover.hidden = !open;
  };

  if (guestTrigger && guestPopover) {
    guestTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = guestTrigger.getAttribute('aria-expanded') === 'true';
      setPopoverOpen(!isOpen);
    });

    guestPopover.addEventListener('click', (event) => {
      event.stopPropagation();
      const btn = event.target.closest('.stepper-btn');
      if (!btn) return;
      const target = btn.dataset.target;
      const delta = Number(btn.dataset.delta || 0);
      if (target === 'adults') {
        guestState.adults = Math.min(30, Math.max(1, guestState.adults + delta));
      } else if (target === 'children') {
        guestState.children = Math.min(15, Math.max(0, guestState.children + delta));
      }
      syncGuestDisplay();
    });

    if (guestDoneBtn) {
      guestDoneBtn.addEventListener('click', () => setPopoverOpen(false));
    }

    document.addEventListener('click', () => setPopoverOpen(false));
  }

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const reservationForm = document.getElementById('reservation-form');
  if (reservationForm) {
    reservationForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const chosenDate = dateInput ? dateInput.value : 'Today';
      const slot = document.getElementById('booking-slot')?.value || '07:30 PM – Dinner';
      const occasion = document.getElementById('booking-occasion')?.value || 'Family Dining Booth';
      const summary = guestSummary ? guestSummary.textContent : '2 Adults, 0 Children';

      const text =
        `Hello Charcoal Fine Dining! I would like to reserve a table:\n` +
        `• Date: ${chosenDate}\n` +
        `• Time Slot: ${slot}\n` +
        `• Guests: ${summary}\n` +
        `• Seating Preference: ${occasion}`;

      openWhatsApp(text);
    });
  }

  const groupBtn = document.getElementById('group-whatsapp-btn');
  if (groupBtn) {
    groupBtn.addEventListener('click', () => {
      openWhatsApp(
        'Hello Charcoal Fine Dining! We would like to inquire about a Group Dining Package (₹799+/plate, min 15 guests). Please share menu options and availability.'
      );
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Menu Tabs
     ------------------------------------------------------------------------ */
  const MENU_DATA = {
    tandoor: {
      image: './assets/images/dish-kebab-skillet.jpg',
      alt: 'Steaming assorted tandoor kebab and tikka platter in a cast-iron skillet',
      tag: "Chef's Flame",
      title: 'Sizzling Cast-Iron Kebab Platters',
      desc: 'Served tableside over cedar wood slices with crisp salads and house mint chutney.',
      items: [
        {
          name: 'Charcoal Subj Galauti Kebab',
          price: '₹375',
          desc: 'Melt-in-mouth spiced vegetable medallions seared over glowing charcoal with traditional Awadhi aromatics.'
        },
        {
          name: 'Dahi Ke Kebab / Dahi Ke Shole',
          price: '₹350',
          desc: 'Crisp golden parcels filled with hung curd, fresh herbs, and mild green chilli—a house crowd favorite.'
        },
        {
          name: 'Paneer Tikka Aapki Pasand',
          price: '₹375',
          desc: 'Cottage cheese cubes marinated to your spice preference and blistered in the clay tandoor.'
        },
        {
          name: 'Charcoal Vegetarian Platter',
          price: '₹525',
          desc: 'Assorted smokey tandoor kebabs, tikkas, and grilled bites served sizzling with mint chutney.'
        },
        {
          name: 'Lehsuni / Hariyali Murgh Tikka',
          price: '₹425',
          desc: 'Succulent chicken morsels infused with roasted garlic or fresh coriander-mint marinade.'
        },
        {
          name: 'Mutton Seekh / Galouti Kebab',
          price: '₹575',
          desc: 'Finely minced spiced lamb skewers and heritage galouti patties finished with clarified butter.'
        },
        {
          name: 'Charcoal Non-Veg Platter',
          price: '₹675',
          desc: 'Grand sharing skillet combining chicken tikkas, tangri, seekh kebabs, and charred accompaniments.'
        }
      ]
    },
    mains: {
      image: './assets/images/dish-curry-bowl.jpg',
      alt: 'Rich North Indian kofta and kadai curry in hammered bowl',
      tag: 'Slow-Simmered',
      title: 'Heritage North Indian Handis',
      desc: 'Paired with blistered Garlic Naan, Pudina Paratha, or aromatic saffron-infused Dum Biryani.',
      items: [
        {
          name: 'Paneer Dhaniya Adraki',
          price: '₹395',
          desc: 'Fresh cottage cheese simmered with crushed coriander seeds, julienned ginger, and rich tomato-cashew gravy.'
        },
        {
          name: 'Subz Bagicha Handi',
          price: '₹325',
          desc: 'Seasonal garden vegetables slow-cooked in earthen-style spiced masala.'
        },
        {
          name: 'Palak Paneer',
          price: '₹375',
          desc: 'Velvety tempered spinach puree folded with soft pan-seared paneer cubes.'
        },
        {
          name: 'Murgh Curry Home Style',
          price: '₹450',
          desc: 'Bone-in chicken braised gently in caramelized onion, ginger-garlic, and whole garam masala.'
        },
        {
          name: 'Veg Dum Biryani',
          price: '₹250',
          desc: 'Long-grain basmati layered with spiced vegetables, mint, and fried onions, sealed and steamed.'
        },
        {
          name: 'Chicken Dum Biryani',
          price: '₹350',
          desc: 'Fragrant Awadhi-style dum biryani served with cooling burani raita.'
        },
        {
          name: 'Garlic Naan / Pudina Paratha',
          price: '₹90',
          desc: 'Tandoor-baked flatbreads brushed with butter, roasted garlic, or crushed mint.'
        }
      ]
    },
    oriental: {
      image: './assets/images/dish-sizzler.jpg',
      alt: 'Chinese sizzler platter with sesame chilli bites and noodles',
      tag: 'Wok & Skillet',
      title: 'Fiery Sizzlers & Skillet Pastas',
      desc: 'Crowd-pleasing Indo-Chinese platters and comforting Italian classics cooked fresh to order.',
      items: [
        {
          name: 'Honey Chilli Potato',
          price: '₹275',
          desc: 'Crisp double-fried potato fingers glazed in smoky sweet-chilli sauce and toasted sesame.'
        },
        {
          name: 'Mushroom & Baby Corn Salt & Pepper',
          price: '₹350',
          desc: 'Wok-tossed crunchy mushrooms and baby corn with crushed pepper, scallions, and garlic.'
        },
        {
          name: 'Chilli Paneer / Chilli Chicken',
          price: '₹350 / ₹450',
          desc: 'Classic Indo-Chinese wok toss with bell peppers, spring onions, and house soy-chilli glaze.'
        },
        {
          name: 'Veg / Chicken Spring Roll',
          price: '₹275 / ₹375',
          desc: 'Crackling golden rolls stuffed with seasoned julienned vegetables or shredded chicken.'
        },
        {
          name: 'American Chopsuey (Veg / Chicken)',
          price: '₹350 / ₹425',
          desc: 'Crispy noodle nest topped with tangy sweet-savory vegetables or chicken.'
        },
        {
          name: 'Spaghetti / Penne Pasta',
          price: '₹275',
          desc: 'Creamy Alfredo, tangy Arrabbiata, or dual-sauce skillet pasta served with crisp garlic bread.'
        }
      ]
    },
    cafe: {
      image: './assets/images/dish-pasta-mocktails.jpg',
      alt: 'Skillet pasta served with two chilled colorful mocktails',
      tag: 'Cafe & Parlour',
      title: 'Mocktails, Boba & Gadbad Ice Cream',
      desc: 'Relaxed cafe refreshments, Banarasi thandai, boba milk teas, and signature ice cream sundaes.',
      items: [
        {
          name: 'Boba Bubble Milk Tea',
          price: '₹175',
          desc: 'Iced Coffee, Classic Milk, Chocolate, Strawberry, Rose, or Banarasi Thandai with chewy tapioca pearls.'
        },
        {
          name: 'Signature Mocktails',
          price: '₹175',
          desc: 'Virgin Mojito, Virgin Blue Lagoon, Virgin Pina Colada, Sunset Crush, or Strawberry Spritzer.'
        },
        {
          name: 'Banarasi Thandai & Cold Coffee',
          price: '₹175',
          desc: 'Traditional saffron-nut thandai or thick blended cafe cold coffee.'
        },
        {
          name: 'Fresh Ice Tea & Floths',
          price: '₹150',
          desc: 'Chilled lemon-mint iced teas and classic frothy coolers.'
        },
        {
          name: 'Delicacy Gadbad Ice Cream Special',
          price: '₹170',
          desc: 'Layered house-special ice cream sundae topped with fruit, jelly, and toasted nuts.'
        },
        {
          name: 'Walnut Brownie with Ice Cream / Rasmalai',
          price: '₹150',
          desc: 'Warm chocolate walnut brownie with vanilla scoop, or chilled saffron-soaked rasmalai.'
        }
      ]
    }
  };

  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuItemsContainer = document.getElementById('menu-items-container');
  const spotlightImg = document.getElementById('menu-spotlight-img');
  const spotlightTag = document.getElementById('menu-spotlight-tag');
  const spotlightTitle = document.getElementById('menu-spotlight-title');
  const spotlightDesc = document.getElementById('menu-spotlight-desc');

  const renderMenuCategory = (key) => {
    const category = MENU_DATA[key];
    if (!category || !menuItemsContainer) return;

    menuItemsContainer.innerHTML = category.items
      .map(
        (item) => `
        <article class="menu-item">
          <div class="menu-item-top">
            <h4>${item.name}</h4>
            <span class="menu-price">${item.price}</span>
          </div>
          <p>${item.desc}</p>
        </article>`
      )
      .join('');

    if (spotlightImg) {
      spotlightImg.src = category.image;
      spotlightImg.alt = category.alt;
    }
    if (spotlightTag) spotlightTag.textContent = category.tag;
    if (spotlightTitle) spotlightTitle.textContent = category.title;
    if (spotlightDesc) spotlightDesc.textContent = category.desc;
  };

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      menuTabs.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderMenuCategory(tab.dataset.category);
    });
  });

  /* ------------------------------------------------------------------------
     4. Gallery Filter & Accessible Lightbox
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  const galleryGrid = document.getElementById('gallery-grid');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((btn) => btn.classList.remove('is-active'));
      pill.classList.add('is-active');

      if (galleryGrid) {
        galleryGrid.classList.toggle('is-filtered', filter !== 'all');
      }

      galleryItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeLightboxList = [];
  let activeLightboxIndex = 0;

  const showLightboxIndex = (index) => {
    if (!activeLightboxList.length || !lightboxImg || !lightboxCaption) return;
    activeLightboxIndex = (index + activeLightboxList.length) % activeLightboxList.length;
    const targetItem = activeLightboxList[activeLightboxIndex];
    const img = targetItem.querySelector('img');
    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    lightboxCaption.textContent = targetItem.dataset.caption || '';
  };

  const openLightbox = (clickedItem) => {
    if (!lightbox) return;
    activeLightboxList = galleryItems.filter((item) => !item.classList.contains('is-hidden'));
    const idx = activeLightboxList.indexOf(clickedItem);
    showLightboxIndex(idx >= 0 ? idx : 0);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxIndex(activeLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxIndex(activeLightboxIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showLightboxIndex(activeLightboxIndex - 1);
    if (event.key === 'ArrowRight') showLightboxIndex(activeLightboxIndex + 1);
  });

  /* ------------------------------------------------------------------------
     5. Interactive FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const answer = button.nextElementSibling;
      button.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) answer.hidden = isExpanded;
    });
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer & Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
