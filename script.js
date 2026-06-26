/* =============================================
   script.js — интерактивность портфолио
   ============================================= */

/* ─── 1. HEADER: тень при скролле ─── */
(function () {
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ─── 2. МОБИЛЬНОЕ МЕНЮ (бургер) ─── */
(function () {
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Закрыть меню при клике по ссылке
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ─── 3. SCROLL REVEAL ─── */
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // срабатывает один раз
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ─── 4. АКТИВНАЯ ССЫЛКА В НАВИГАЦИИ ─── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );

  sections.forEach(s => observer.observe(s));
})();

/* ─── 5. ФИЛЬТРАЦИЯ ПРОЕКТОВ ─── */
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const matches = filter === 'all' || card.dataset.category === filter;

        if (matches) {
          card.classList.remove('hidden');
          // небольшой delay для плавного появления
          requestAnimationFrame(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ─── 6. ВАЛИДАЦИЯ И ОТПРАВКА ФОРМЫ ─── */
(function () {
  const form        = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('name');
  const contactInput = document.getElementById('contact');
  const msgInput     = document.getElementById('message');
  const submitBtn    = document.getElementById('submitBtn');
  const formSuccess  = document.getElementById('formSuccess');

  const nameError    = document.getElementById('nameError');
  const contactError = document.getElementById('contactError');
  const messageError = document.getElementById('messageError');

  /* Хелперы */
  function setError(input, errorEl, msg) {
    input.classList.add('invalid');
    errorEl.textContent = msg;
  }

  function clearError(input, errorEl) {
    input.classList.remove('invalid');
    errorEl.textContent = '';
  }

  function isTelegram(val) {
    return /^@[\w]{4,}$/.test(val.trim());
  }

  function isEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function validateName(val) {
    if (!val.trim()) return 'Введите ваше имя';
    if (val.trim().length < 2) return 'Имя должно быть не менее 2 символов';
    return '';
  }

  function validateContact(val) {
    if (!val.trim()) return 'Укажите Telegram или Email';
    if (!isTelegram(val) && !isEmail(val))
      return 'Введите корректный Telegram (@username) или Email';
    return '';
  }

  function validateMessage(val) {
    if (!val.trim()) return 'Напишите сообщение';
    if (val.trim().length < 20) return 'Сообщение слишком короткое (минимум 20 символов)';
    return '';
  }

  /* Валидация на лету при вводе */
  nameInput.addEventListener('input', () => {
    const err = validateName(nameInput.value);
    err ? setError(nameInput, nameError, err) : clearError(nameInput, nameError);
  });

  contactInput.addEventListener('input', () => {
    const err = validateContact(contactInput.value);
    err ? setError(contactInput, contactError, err) : clearError(contactInput, contactError);
  });

  msgInput.addEventListener('input', () => {
    const err = validateMessage(msgInput.value);
    err ? setError(msgInput, messageError, err) : clearError(msgInput, messageError);
  });

  /* Отправка */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameErr    = validateName(nameInput.value);
    const contactErr = validateContact(contactInput.value);
    const msgErr     = validateMessage(msgInput.value);

    nameErr
      ? setError(nameInput, nameError, nameErr)
      : clearError(nameInput, nameError);

    contactErr
      ? setError(contactInput, contactError, contactErr)
      : clearError(contactInput, contactError);

    msgErr
      ? setError(msgInput, messageError, msgErr)
      : clearError(msgInput, messageError);

    if (nameErr || contactErr || msgErr) return;

    /* Симуляция отправки */
    const btnText   = submitBtn.querySelector('.btn__text');
    const btnLoader = submitBtn.querySelector('.btn__loader');
    submitBtn.disabled = true;
    btnText.hidden   = true;
    btnLoader.hidden = false;

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      btnText.hidden   = false;
      btnLoader.hidden = true;
      formSuccess.hidden = false;

      // Прячем сообщение через 6 секунд
      setTimeout(() => { formSuccess.hidden = true; }, 6000);
    }, 1400);
  });
})();

/* ─── 7. ПЛАВНЫЙ СКРОЛЛ ДЛЯ СТАРЫХ БРАУЗЕРОВ ─── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
