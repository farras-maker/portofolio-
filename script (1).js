// ============================================================
// 1. RESPONSIVE NAVIGATION MENU (Hamburger)
// ============================================================
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');
const navLinks  = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', function () {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Tutup menu saat link diklik (mobile)
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});


// ============================================================
// 2. SMOOTH SCROLLING + Active Link Update
// ============================================================
navLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const top = targetEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }
  });
});


// ============================================================
// 3. NAVBAR SCROLL EFFECT + Active Section Detection
// ============================================================
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function () {
  // Navbar shadow on scroll
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link
  let current = '';
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - navbar.offsetHeight - 20;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top button
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }

  // Trigger skill bars on scroll into view
  animateSkillBars();
});


// ============================================================
// 4. BACK TO TOP BUTTON
// ============================================================
const backToTopBtn = document.getElementById('backToTop');

backToTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ============================================================
// 5. SKILL BAR ANIMATION (Progress Bar)
// ============================================================
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;

  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  const sectionTop = skillsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {
    const fills = document.querySelectorAll('.skill-fill');
    fills.forEach(function (fill) {
      const targetWidth = fill.getAttribute('data-width') + '%';
      fill.style.width = targetWidth;
    });
    skillsAnimated = true;
  }
}

// Cek saat halaman pertama kali dimuat (jika sudah di posisi skills)
animateSkillBars();


// ============================================================
// 6. FORM VALIDATION
// ============================================================
const contactForm = document.getElementById('contact-form');
const nameInput   = document.getElementById('name');
const emailInput  = document.getElementById('email');
const msgInput    = document.getElementById('message');
const nameError   = document.getElementById('name-error');
const emailError  = document.getElementById('email-error');
const msgError    = document.getElementById('message-error');
const formSuccess = document.getElementById('form-success');

function validateEmail(email) {
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function clearErrors() {
  nameInput.classList.remove('input-error');
  emailInput.classList.remove('input-error');
  msgInput.classList.remove('input-error');
  nameError.textContent = '';
  emailError.textContent = '';
  msgError.textContent = '';
}

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  clearErrors();
  formSuccess.style.display = 'none';

  var isValid = true;

  // Validasi nama tidak boleh kosong
  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Nama tidak boleh kosong.';
    nameInput.classList.add('input-error');
    isValid = false;
  }

  // Validasi email harus valid
  if (emailInput.value.trim() === '') {
    emailError.textContent = 'Email tidak boleh kosong.';
    emailInput.classList.add('input-error');
    isValid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    emailError.textContent = 'Format email tidak valid.';
    emailInput.classList.add('input-error');
    isValid = false;
  }

  // Validasi pesan minimal 10 karakter
  if (msgInput.value.trim().length < 10) {
    msgError.textContent = 'Pesan minimal 10 karakter.';
    msgInput.classList.add('input-error');
    isValid = false;
  }

  if (isValid) {
    // Tampilkan pesan sukses
    formSuccess.style.display = 'block';
    // Reset form
    contactForm.reset();
    // Sembunyikan pesan sukses setelah 4 detik
    setTimeout(function () {
      formSuccess.style.display = 'none';
    }, 4000);
  }
});

// Real-time clear error saat user mulai mengetik
nameInput.addEventListener('input', function () {
  if (nameInput.value.trim() !== '') {
    nameInput.classList.remove('input-error');
    nameError.textContent = '';
  }
});

emailInput.addEventListener('input', function () {
  if (validateEmail(emailInput.value.trim())) {
    emailInput.classList.remove('input-error');
    emailError.textContent = '';
  }
});

msgInput.addEventListener('input', function () {
  if (msgInput.value.trim().length >= 10) {
    msgInput.classList.remove('input-error');
    msgError.textContent = '';
  }
});
