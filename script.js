/* -------------------------
   DOM refs
   ------------------------- */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileLinks = mobileNav ? mobileNav.querySelectorAll('a') : [];
const yearEl = document.getElementById('year');
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

/* set year */
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* -------------------------
   Mobile nav open/close & hamburger animation
   ------------------------- */
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileNav.setAttribute('aria-hidden', String(!isOpen));
});

/* close overlay when a link is clicked */
mobileLinks.forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  });
});

/* close on escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded','false');
    mobileNav.setAttribute('aria-hidden','true');
  }
});

/* -------------------------
   Typewriter effect (WELCOME fixed)
   Words loop: TO MY DESIGN, CLIENTS, DESIGNERS
   ------------------------- */
const display = document.getElementById('typeText');
const words = ['TO MY DESIGN', 'CLIENTS', 'DESIGNERS'];
let wIndex = 0;
let cIndex = 0;
let deleting = false;
const typingSpeed = 90;      // ms per character when typing
const deletingSpeed = 40;    // ms per character when deleting
const holdAfterTyping = 900; // pause after a word is fully typed
const holdAfterDeleting = 200; // small pause after deleting

function tick() {
  const current = words[wIndex];
  if (!deleting) {
    // type forward
    display.textContent = current.slice(0, ++cIndex);
    if (cIndex === current.length) {
      // finished typing -> wait, then start deleting
      deleting = true;
      setTimeout(tick, holdAfterTyping);
      return;
    }
    setTimeout(tick, typingSpeed);
  } else {
    // deleting
    display.textContent = current.slice(0, --cIndex);
    if (cIndex === 0) {
      deleting = false;
      wIndex = (wIndex + 1) % words.length;
      setTimeout(tick, holdAfterDeleting);
      return;
    }
    setTimeout(tick, deletingSpeed);
  }
}
// start after a short initial delay so hero reads nicely
setTimeout(tick, 600);

/* -------------------------
   Contact form (demo handling)
   ------------------------- */
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if (!email || !message) {
      if (formNote) {
        formNote.textContent = 'Please provide both email and a message.';
        formNote.style.color = '#ff9b9b';
      }
      return;
    }
    if (formNote) {
      formNote.textContent = 'Thanks — message queued (demo).';
      formNote.style.color = '#bfe9d8';
    }
    // reset form shortly
    setTimeout(() => contactForm.reset(), 700);
  });
}

/* -------------------------
   Extra: close overlay if click outside nav content (optional)
   ------------------------- */
mobileNav.addEventListener('click', (e) => {
  if (e.target === mobileNav) {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded','false');
    mobileNav.setAttribute('aria-hidden','true');
  }
});
