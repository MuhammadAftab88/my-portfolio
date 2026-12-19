document.addEventListener('DOMContentLoaded', () => {

  // --- Fix Horizontal Scroll: clamp any element wider than viewport ---
  // This runs once on load and catches any overflow CSS missed
  const fixOverflow = () => {
    const docWidth = document.documentElement.offsetWidth;
    document.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      // Skip fixed/absolute positioned elements (they don't cause scroll)
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'absolute') return;
      if (rect.right > docWidth + 2) {
        el.style.maxWidth = '100%';
        el.style.overflowX = 'hidden';
      }
    });
  };
  fixOverflow();
  window.addEventListener('resize', fixOverflow);

  // --- Header Scroll Effect & Navigation Highlight ---
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Scroll header styling
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy active link updater
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= (sectionTop - 160)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // --- Mobile Navigation Full-Screen Overlay ---
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-links');
  const navBackdrop = document.getElementById('nav-backdrop');

  function openNav() {
    navMenu.classList.add('active');
    menuToggle.classList.add('open');
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // lock scroll
  }

  function closeNav() {
    navMenu.classList.remove('active');
    menuToggle.classList.remove('open');
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.style.overflow = ''; // unlock scroll
  }

  menuToggle.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) closeNav();
    else openNav();
  });

  // Click backdrop to close
  if (navBackdrop) navBackdrop.addEventListener('click', closeNav);

  // Close when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // Keep same-page navigation from adding section fragments to the URL.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;

      event.preventDefault();
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // --- Background Hover Cursor Glow & Mascot Follower ---
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorMascot = document.getElementById('cursor-mascot');

  if (window.innerWidth > 1024) {
    cursorGlow.style.display = 'block';
    if (cursorMascot) cursorMascot.style.display = 'block';

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let mascotX = mouseX;
    let mascotY = mouseY;
    const speed = 0.12;
    let firstMove = true;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorGlow.style.left = `${mouseX}px`;
      cursorGlow.style.top = `${mouseY}px`;

      if (firstMove) {
        mascotX = mouseX;
        mascotY = mouseY;
        firstMove = false;
        if (cursorMascot) cursorMascot.style.opacity = '1';
      }
    });

    function animateMascot() {
      mascotX += (mouseX - mascotX) * speed;
      mascotY += (mouseY - mascotY) * speed;

      if (cursorMascot) {
        cursorMascot.style.left = `${mascotX}px`;
        cursorMascot.style.top = `${mascotY}px`;
      }

      requestAnimationFrame(animateMascot);
    }

    requestAnimationFrame(animateMascot);
  }

  // --- Interactive Tech Stack Details ---
  const stackItems = document.querySelectorAll('.stack-item');
  const detailsBox = document.getElementById('tech-details-box');
  const detailsTitle = document.getElementById('tech-details-title');
  const detailsDesc = document.getElementById('tech-details-desc');

  const techData = {
    figma: {
      title: "Figma (UI/UX & Design Systems)",
      desc: "I design complete, responsive website layouts, application dashboards, brand style guides, and click-through wireframes in Figma first. This lets you inspect and approve visual elements before I write a single line of code, reducing project revisions."
    },
    photoshop: {
      title: "Adobe Photoshop (Graphic Assets)",
      desc: "I use Photoshop to create high-resolution marketing banners, social media posters, flyer templates, and raster modifications. This gives your branding mockups a high-fidelity look that is ready for both digital publish and physical print."
    },
    illustrator: {
      title: "Adobe Illustrator (Vector Branding)",
      desc: "I design scalable logos, vector business card graphics, corporate letterheads, and print layouts in Illustrator. Since vectors are resolution-independent, your designs will remain perfectly sharp and clear from small mobile icons to billboard sizes."
    },
    javascript: {
      title: "JavaScript ES6+ (Frontend Interactivity)",
      desc: "I write vanilla, modern JavaScript to build interactive widgets, multi-step calculation engines (like the project cost estimator below), modal overlays, and smooth event listeners. This results in clean, fast load times without bulky frame dependencies."
    },
    css: {
      title: "CSS3 & Responsive Design Systems",
      desc: "I construct design systems using CSS Variables, Flexbox, and Grid for pixel-perfect layouts. I also design responsive media queries so your site looks spectacular on all screen widths, from small mobile screens to large desktop monitors."
    },
    ai: {
      title: "Generative AI Media & Content Decks",
      desc: "I harness advanced AI models to generate marketing video scripts, edit cinematic media clips, generate custom design themes, and outline academic assignments. I also design corporate slides, pitches, and academic presentation decks."
    },
    wordpress: {
      title: "WordPress (CMS Development)",
      desc: "I develop custom WordPress sites, configure plugins (WooCommerce for e-commerce, Elementor/Divi for page layout styling), manage hosting migrations, and implement SEO dashboards. This is ideal for businesses that want a fully editable dashboard to manage content independently."
    }
  };

  stackItems.forEach(item => {
    item.addEventListener('click', () => {
      const tech = item.getAttribute('data-tech');
      const data = techData[tech];
      
      if (data) {
        // Remove active class from all other items and add to clicked
        stackItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // Smooth text change effect: quick fade-out, update text, fade-in
        detailsBox.style.opacity = '0.3';
        detailsBox.style.transform = 'translateY(5px)';
        
        setTimeout(() => {
          detailsTitle.innerText = data.title;
          detailsDesc.innerText = data.desc;
          
          // Apply custom accent color highlight based on tech profiles
          if (tech === 'figma') detailsTitle.style.color = '#ff7262';
          else if (tech === 'photoshop') detailsTitle.style.color = '#31a8ff';
          else if (tech === 'illustrator') detailsTitle.style.color = '#ff9a00';
          else if (tech === 'javascript') detailsTitle.style.color = '#f7df1e';
          else if (tech === 'css') detailsTitle.style.color = '#1572b6';
          else if (tech === 'ai') detailsTitle.style.color = 'var(--secondary)';
          else if (tech === 'wordpress') detailsTitle.style.color = '#21759b';
          
          detailsBox.style.opacity = '1';
          detailsBox.style.transform = 'translateY(0)';
        }, 150);
      }
    });
  });

  // --- Animate portfolio statistics once when they first enter view ---
  const statValues = document.querySelectorAll('.stats-value span[data-count]');

  if (statValues.length) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const statsSection = document.getElementById('stats');
    const statsCards = statsSection.querySelectorAll('.stats-card');

    const showFinalStats = () => {
      statValues.forEach(value => {
        value.textContent = `${value.dataset.count}${value.dataset.suffix}`;
      });
      statsCards.forEach(card => card.classList.add('is-visible'));
    };

    if (reducedMotion || !('IntersectionObserver' in window)) {
      showFinalStats();
    } else {
      statsSection.classList.add('stats-section--animated');
      statValues.forEach(value => {
        value.textContent = `1${value.dataset.suffix}`;
      });

      const statsObserver = new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;

        observer.disconnect();
        statsCards.forEach((card, index) => {
          card.style.setProperty('--reveal-delay', `${index * 120}ms`);
          card.classList.add('is-visible');
        });

        const duration = 900;
        const startTime = performance.now();

        const updateStats = currentTime => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          statValues.forEach(value => {
            const target = Number(value.dataset.count);
            const current = Math.min(target, Math.floor(1 + (target - 1) * easedProgress));
            value.textContent = `${current}${value.dataset.suffix}`;
          });

          if (progress < 1) requestAnimationFrame(updateStats);
        };

        requestAnimationFrame(updateStats);
      }, { threshold: 0.25 });

      statsObserver.observe(statsSection);
    }
  }

  // --- Portfolio Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(button => button.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --- Portfolio Lightbox / Modal Image Viewer ---
  const modal = document.getElementById('portfolio-modal');
  const modalImg = document.getElementById('modal-img');
  const closeBtn = document.getElementById('modal-close');
  const imgContainers = document.querySelectorAll('.portfolio-img-container');

  imgContainers.forEach(container => {
    container.addEventListener('click', (event) => {
      const clickedImage = event.target.closest('img');
      const img = clickedImage && container.contains(clickedImage)
        ? clickedImage
        : container.querySelector('img');
      if (img) {
        modalImg.src = img.currentSrc || img.src;
        modalImg.alt = img.alt || 'Portfolio image preview';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalImg.src = '';
    }, 300);
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });



  // --- Contact Form → WhatsApp Integration ---
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const reviewLink = document.getElementById('write-review-link');
  const reviewToggleLabel = document.getElementById('review-toggle-label');
  const reviewFormPanel = document.getElementById('review-form-panel');
  const reviewForm = document.getElementById('review-form');
  const reviewGrid = document.querySelector('.reviews-grid');
  const reviewName = document.getElementById('review-name');
  const reviewRole = document.getElementById('review-role');
  const reviewRating = document.getElementById('review-rating');
  const reviewText = document.getElementById('review-text');
  const reviewSubmitStatus = document.getElementById('review-submit-status');
  const reviewStorageKey = 'aftab-client-reviews';

  const isStoredReview = (review) => (
    review &&
    typeof review === 'object' &&
    typeof review.name === 'string' &&
    typeof review.role === 'string' &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.text === 'string'
  );

  const createReviewCard = (review) => {
    const card = document.createElement('article');
    card.className = 'review-card glass-panel';

    const cardTop = document.createElement('div');
    cardTop.className = 'review-card-top';

    const stars = document.createElement('span');
    stars.className = 'review-stars';
    stars.setAttribute('aria-label', `${review.rating} out of 5 stars`);
    stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    cardTop.appendChild(stars);

    const quote = document.createElement('blockquote');
    quote.className = 'review-quote';
    quote.textContent = `“${review.text}”`;

    const attribution = document.createElement('footer');
    attribution.className = 'review-attribution';

    const author = document.createElement('cite');
    author.className = 'review-author';
    author.textContent = review.name;
    attribution.appendChild(author);

    if (review.role) {
      const role = document.createElement('span');
      role.className = 'review-role';
      role.textContent = review.role;
      attribution.appendChild(role);
    }

    card.append(cardTop, quote, attribution);
    return card;
  };

  let savedReviews = [];
  let reviewStorageReady = true;

  try {
    const storedReviews = localStorage.getItem(reviewStorageKey);
    if (storedReviews) {
      savedReviews = JSON.parse(storedReviews);
      if (!Array.isArray(savedReviews) || savedReviews.some(review => !isStoredReview(review))) {
        throw new Error('Stored reviews have an invalid format.');
      }
      savedReviews.slice().reverse().forEach(review => {
        reviewGrid.prepend(createReviewCard(review));
      });
    }
  } catch (error) {
    reviewStorageReady = false;
    console.error('Unable to load saved reviews.', error);
    reviewSubmitStatus.textContent = 'Saved reviews could not be loaded in this browser. Please check browser storage settings.';
  }

  reviewLink.addEventListener('click', () => {
    const isOpen = reviewFormPanel.hidden;
    reviewFormPanel.hidden = !isOpen;
    reviewLink.setAttribute('aria-expanded', String(isOpen));
    reviewLink.classList.toggle('is-open', isOpen);
    reviewToggleLabel.textContent = isOpen ? 'Close Review Form' : 'Write a Review';

    if (isOpen) {
      reviewFormPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      reviewName.focus({ preventScroll: true });
    } else {
      reviewLink.focus();
    }
  });

  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const review = {
      name: reviewName.value.trim(),
      role: reviewRole.value.trim(),
      rating: Number(reviewRating.value),
      text: reviewText.value.trim()
    };

    if (!review.name || !review.text) {
      reviewSubmitStatus.textContent = 'Please enter your name and review text.';
      return;
    }

    if (!reviewStorageReady) {
      reviewSubmitStatus.textContent = 'Your review could not be saved because browser storage is unavailable or invalid.';
      return;
    }

    const updatedReviews = [review, ...savedReviews];

    try {
      localStorage.setItem(reviewStorageKey, JSON.stringify(updatedReviews));
    } catch (error) {
      console.error('Unable to save submitted review.', error);
      reviewSubmitStatus.textContent = 'Your review could not be saved in this browser. Check available storage and try again.';
      return;
    }

    savedReviews = updatedReviews;
    const reviewCard = createReviewCard(review);
    reviewGrid.prepend(reviewCard);
    reviewForm.reset();
    reviewFormPanel.hidden = true;
    reviewLink.setAttribute('aria-expanded', 'false');
    reviewLink.classList.remove('is-open');
    reviewToggleLabel.textContent = 'Write a Review';
    reviewSubmitStatus.textContent = `Thanks, ${review.name}! Your review is now visible on this device.`;
    reviewCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const service = document.getElementById('form-service').value;
    const message = document.getElementById('form-message').value.trim();
    const isReview = service === 'client-review';

    // Build a clean WhatsApp message
    const waText =
      `👋 *New ${isReview ? 'Client Review' : 'Project Inquiry'}*\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Service:* ${isReview ? 'Review / Feedback' : service}\n\n` +
      `*${isReview ? 'Review' : 'Message'}:*\n${message}`;

    // Encode and open WhatsApp
    const waNumber = '923047836038'; // +92 304 783 6038
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;

    // Show success toast
    toast.classList.add('show');
    contactForm.reset();
    setTimeout(() => toast.classList.remove('show'), 4000);

    // Open WhatsApp in new tab after brief delay (so user sees toast)
    setTimeout(() => window.open(waUrl, '_blank'), 600);
  });
});
