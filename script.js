// ==========================================================
// MOBILE MENU TOGGLE
// ==========================================================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // close menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

// ==========================================================
// ENQUIRY FORM -> SEND VIA WHATSAPP
// ==========================================================
const enqSubmit = document.getElementById('enq-submit');
const enqName = document.getElementById('enq-name');
const enqPhone = document.getElementById('enq-phone');
const enqMsg = document.getElementById('enq-msg');
const enqError = document.getElementById('enq-error');

const WHATSAPP_NUMBER = '919551668554';

if (enqSubmit) {
  enqSubmit.addEventListener('click', () => {
    const name = enqName.value.trim();
    const phone = enqPhone.value.trim();
    const msg = enqMsg.value.trim();

    if (!name || !msg) {
      enqError.classList.remove('hidden');
      return;
    }
    enqError.classList.add('hidden');

    let text = `Hi Dinesh, I'm ${name}.`;
    if (phone) text += ` My contact: ${phone}.`;
    text += ` ${msg}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  });
}

// ==========================================================
// ACTIVE NAV LINK ON SCROLL
// ==========================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navlinks a');

function setActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);