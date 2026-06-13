/* ===== CONTACT FORM ===== */

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const origText = btn.textContent;
    btn.textContent = 'SENDING...';
    btn.disabled = true;

    // Simulate sending (replace with real endpoint like Formspree or EmailJS)
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Show success
    formStatus.style.display = 'block';
    formStatus.style.background = '#00E5FF';
    formStatus.style.border = '3px solid #000';
    formStatus.style.boxShadow = '4px 4px 0 #000';
    formStatus.style.padding = '14px 20px';
    formStatus.style.fontFamily = 'var(--font-mono)';
    formStatus.style.fontWeight = '700';
    formStatus.style.fontSize = '0.85rem';
    formStatus.style.marginTop = '16px';
    formStatus.textContent = '✓ MESSAGE SENT! I\'ll get back to you shortly.';

    contactForm.reset();
    btn.textContent = origText;
    btn.disabled = false;

    setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
  });
}
