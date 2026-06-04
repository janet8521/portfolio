/* =========================================================
   Janet Kyalo — Portfolio interactions
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

    const navbar     = document.getElementById('navbar');
    const hamburger  = document.getElementById('hamburger');
    const navLinks   = document.getElementById('navLinks');
    const links      = document.querySelectorAll('.nav-link');
    const backToTop  = document.getElementById('backToTop');
    const sections   = document.querySelectorAll('section[id], header[id]');

    /* ---- Current year in footer ---- */
    document.getElementById('year').textContent = new Date().getFullYear();

    /* ---- Mobile nav toggle ---- */
    const closeMenu = () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
    };
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        hamburger.classList.toggle('open');
    });
    links.forEach(link => link.addEventListener('click', closeMenu));

    /* ---- Navbar shadow + back-to-top on scroll ---- */
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
        backToTop.classList.toggle('show', window.scrollY > 500);
        highlightActiveLink();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---- Active link based on scroll position ---- */
    function highlightActiveLink() {
        let current = '';
        const offset = 120;
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - offset) {
                current = section.getAttribute('id');
            }
        });
        links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    /* ---- Scroll reveal animation ---- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('visible'));
    }

    /* =====================================================
       CONTACT FORM + EMAIL INTEGRATION
       -----------------------------------------------------
       This uses a "mailto" integration that works without a
       backend: on submit it validates, then opens the user's
       email client with a pre-filled message to Janet.

       To send silently (no email client) you can swap in a
       service like EmailJS or Formspree — see the comment at
       the bottom of this block.
       ===================================================== */
    const RECIPIENT = 'kyalojanet671@gmail.com';
    const form      = document.getElementById('contactForm');
    const status    = document.getElementById('formStatus');

    const setError = (input, message) => {
        const group = input.closest('.form-group');
        group.classList.add('invalid');
        group.querySelector('.error-msg').textContent = message;
    };
    const clearError = (input) => {
        const group = input.closest('.form-group');
        group.classList.remove('invalid');
        group.querySelector('.error-msg').textContent = '';
    };
    const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        status.textContent = '';
        status.className = 'form-status';

        const name    = form.name;
        const email   = form.email;
        const message = form.message;
        let valid = true;

        if (!name.value.trim()) { setError(name, 'Please enter your name.'); valid = false; }
        else clearError(name);

        if (!email.value.trim())      { setError(email, 'Please enter your email.'); valid = false; }
        else if (!isEmail(email.value)) { setError(email, 'Please enter a valid email address.'); valid = false; }
        else clearError(email);

        if (!message.value.trim()) { setError(message, 'Please enter a message.'); valid = false; }
        else clearError(message);

        if (!valid) return;

        /* Build a pre-filled email and open the user's mail client */
        const subject = encodeURIComponent(`Portfolio enquiry from ${name.value.trim()}`);
        const body    = encodeURIComponent(
            `Name: ${name.value.trim()}\n` +
            `Email: ${email.value.trim()}\n\n` +
            `${message.value.trim()}`
        );
        window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`;

        status.textContent = 'Opening your email app… thank you for reaching out!';
        status.classList.add('success');
        form.reset();
    });

    /* Clear field errors as the user types */
    form.querySelectorAll('input, textarea').forEach(el => {
        el.addEventListener('input', () => clearError(el));
    });

    /* ---------------------------------------------------------
       OPTIONAL: send without opening an email client (EmailJS)
       ---------------------------------------------------------
       1. Create a free account at https://www.emailjs.com
       2. Add this in <head>:
          <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser/dist/email.min.js"></script>
       3. Replace the mailto block above with:

          emailjs.init('YOUR_PUBLIC_KEY');
          emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
              from_name: name.value, reply_to: email.value, message: message.value
          }).then(() => {
              status.textContent = 'Message sent — thank you!';
              status.classList.add('success');
              form.reset();
          }).catch(() => {
              status.textContent = 'Something went wrong. Please email me directly.';
              status.classList.add('error');
          });
    --------------------------------------------------------- */
});
