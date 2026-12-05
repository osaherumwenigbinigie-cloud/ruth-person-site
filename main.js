/* ============================================================
   RUTH - PERSONAL PORTFOLIO
   main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     1. NAVBAR - add background after scroll
     ---------------------------------------------------------- */
  var nav = document.getElementById('nav');

  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ----------------------------------------------------------
     2. MOBILE MENU
     ---------------------------------------------------------- */
  var burger = document.getElementById('burger');
  var navLinks = document.getElementById('navLinks');
  var links = document.querySelectorAll('.nav__link');

  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    }
  }


  /* ----------------------------------------------------------
     3. ACTIVE NAV LINK
     ---------------------------------------------------------- */
  var sections = document.querySelectorAll('section[id]');

  if (sections.length > 0 && links.length > 0 && 'IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          for (var j = 0; j < links.length; j++) {
            if (links[j].getAttribute('href') === '#' + id) {
              links[j].classList.add('is-active');
            } else {
              links[j].classList.remove('is-active');
            }
          }
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    for (var k = 0; k < sections.length; k++) {
      navObserver.observe(sections[k]);
    }
  }


  /* ----------------------------------------------------------
     4. SCROLL REVEAL
     ---------------------------------------------------------- */
  var revealElements = document.querySelectorAll('.reveal');

  // Fallback: if the browser doesn't support IntersectionObserver,
  // just show everything immediately.
  if (!('IntersectionObserver' in window)) {
    for (var r = 0; r < revealElements.length; r++) {
      revealElements[r].classList.add('is-visible');
    }
    return;
  }

  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  for (var m = 0; m < revealElements.length; m++) {
    revealObserver.observe(revealElements[m]);
  }

});








// about section

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================
     1. NAVBAR — add background after scroll
     ========================================================== */
  const nav = document.getElementById('nav');

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load


  /* ==========================================================
     2. MOBILE MENU — toggle, close on link click
     ========================================================== */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  const links    = document.querySelectorAll('.nav__link');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);

      // Lock page scroll while menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when any link is clicked
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }


  /* ==========================================================
     3. ACTIVE NAV LINK — highlight section in view
     ========================================================== */
  const sections = document.querySelectorAll('section[id]');

  if (sections.length > 0 && links.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach(link => {
            link.classList.toggle(
              'is-active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(section => navObserver.observe(section));
  }


  /* ==========================================================
     4. SCROLL REVEAL — fade in .reveal elements
     ========================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  // Fallback: if IntersectionObserver isn't supported, show everything
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

});






// skills seconds
  /* ----------------------------------------------------------
     5. SKILL BARS - animate width when they enter the viewport
     ---------------------------------------------------------- */
  var skillFills = document.querySelectorAll('.skill__fill');

  if ('IntersectionObserver' in window && skillFills.length > 0) {

    var skillObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var fill = entry.target;
          var value = fill.getAttribute('data-value');

          if (value) {
            fill.style.width = value + '%';
          }

          observer.unobserve(fill);
        }
      });
    }, {
      threshold: 0.4,
      rootMargin: '0px 0px -40px 0px'
    });

    for (var s = 0; s < skillFills.length; s++) {
      skillObserver.observe(skillFills[s]);
    }

  } else {
    // Fallback: if the browser can't observe, just fill every bar
    for (var f = 0; f < skillFills.length; f++) {
      var v = skillFills[f].getAttribute('data-value');
      if (v) skillFills[f].style.width = v + '%';
    }
  }






// Experience section
/* ============================================================
   RUTH — PERSONAL PORTFOLIO
   main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     1. NAVBAR — add background after scroll
     ---------------------------------------------------------- */
  var nav = document.getElementById('nav');

  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ----------------------------------------------------------
     2. MOBILE MENU
     ---------------------------------------------------------- */
  var burger   = document.getElementById('burger');
  var navLinks = document.getElementById('navLinks');
  var links    = document.querySelectorAll('.nav__link');

  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    }
  }


  /* ----------------------------------------------------------
     3. SCROLL REVEAL
     ---------------------------------------------------------- */
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    for (var r = 0; r < revealElements.length; r++) {
      revealObserver.observe(revealElements[r]);
    }
  } else {
    // Fallback — no IntersectionObserver support
    for (var r2 = 0; r2 < revealElements.length; r2++) {
      revealElements[r2].classList.add('is-visible');
    }
  }


  /* ----------------------------------------------------------
     4. EXPERIENCE — animated timeline line
     ---------------------------------------------------------- */
  var timeline = document.getElementById('timeline');
  var line     = document.getElementById('timelineLine');

  if (timeline && line) {
    var ticking = false;

    function updateTimeline() {
      var rect = timeline.getBoundingClientRect();
      var vh   = window.innerHeight;

      var start    = vh * 0.8;
      var total    = rect.height + (start - vh * 0.45);
      var progress = (start - rect.top) / total;
      var clamped  = Math.min(Math.max(progress, 0), 1);

      line.style.height = (clamped * 100) + '%';
      ticking = false;
    }

    function onTimelineScroll() {
      if (!ticking) {
        requestAnimationFrame(updateTimeline);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onTimelineScroll, { passive: true });
    window.addEventListener('resize', onTimelineScroll);
    updateTimeline();
  }

});





// contact section
  /* ----------------------------------------------------------
     7. CONTACT FORM - validation + submit handling
     ---------------------------------------------------------- */
  var form      = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var formMsg   = document.getElementById('formMsg');

  if (form) {

    /* --- Helpers --- */

    function setError(input, message) {
      var field = input.closest('.field');
      if (!field) return;
      var error = field.querySelector('.field__error');
      if (error) error.textContent = message;
      field.classList.add('has-error');
    }

    function clearError(input) {
      var field = input.closest('.field');
      if (!field) return;
      var error = field.querySelector('.field__error');
      if (error) error.textContent = '';
      field.classList.remove('has-error');
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validateField(input) {
      var value = input.value.trim();
      var name  = input.name;

      if (input.required && !value) {
        setError(input, 'This field is required.');
        return false;
      }

      if (name === 'email' && value && !isValidEmail(value)) {
        setError(input, 'Please enter a valid email address.');
        return false;
      }

      if (name === 'name' && value && value.length < 2) {
        setError(input, 'Please enter at least 2 characters.');
        return false;
      }

      if (name === 'message' && value && value.length < 10) {
        setError(input, 'Message should be at least 10 characters.');
        return false;
      }

      clearError(input);
      return true;
    }

    /* --- Live validation --- */
    var fieldsToValidate = form.querySelectorAll(
      'input[name="name"], input[name="email"], textarea[name="message"]'
    );

    for (var i = 0; i < fieldsToValidate.length; i++) {
      (function (input) {
        input.addEventListener('blur', function () {
          validateField(input);
        });
        input.addEventListener('input', function () {
          if (input.closest('.field').classList.contains('has-error')) {
            validateField(input);
          }
        });
      })(fieldsToValidate[i]);
    }

    /* --- Submit --- */
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var allValid = true;
      for (var j = 0; j < fieldsToValidate.length; j++) {
        if (!validateField(fieldsToValidate[j])) allValid = false;
      }

      if (!allValid) {
        formMsg.textContent = 'Please fix the highlighted fields.';
        formMsg.classList.remove('is-success');

        var firstError = form.querySelector('.field.has-error input, .field.has-error textarea');
        if (firstError) firstError.focus();
        return;
      }

      // Loading state
      submitBtn.classList.add('is-sending');
      submitBtn.querySelector('.btn__label').textContent = 'Sending...';
      formMsg.textContent = '';
      formMsg.classList.remove('is-success');

      // Simulated send — replace with fetch() to your endpoint
      setTimeout(function () {
        formMsg.textContent = 'Thank you! Your message has been sent.';
        formMsg.classList.add('is-success');
        form.reset();

        for (var k = 0; k < fieldsToValidate.length; k++) {
          clearError(fieldsToValidate[k]);
        }

        submitBtn.classList.remove('is-sending');
        submitBtn.querySelector('.btn__label').textContent = 'Send Message';

        setTimeout(function () {
          formMsg.textContent = '';
          formMsg.classList.remove('is-success');
        }, 6000);

      }, 1200);
    });
  }