document.addEventListener("DOMContentLoaded", () => {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    function updateTime() {
      timeElement.textContent = `Current time: ${new Date().toLocaleTimeString()}`;
    }
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    window.addEventListener("beforeunload", () => clearInterval(intervalId));
  }

  // Contact form validation
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Reset error and success messages
      document.querySelectorAll('.error').forEach(error => error.style.display = 'none');
      document.querySelector('[data-testid="test-contact-success"]').style.display = 'none';

      // Validate full name
      const name = document.getElementById('contact-name').value.trim();
      if (!name) {
        document.querySelector('[data-testid="test-contact-error-name"]').style.display = 'block';
        isValid = false;
      }

      // Validate email
      const email = document.getElementById('contact-email').value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        document.querySelector('[data-testid="test-contact-error-email"]').style.display = 'block';
        isValid = false;
      }

      // Validate subject
      const subject = document.getElementById('contact-subject').value.trim();
      if (!subject) {
        document.querySelector('[data-testid="test-contact-error-subject"]').style.display = 'block';
        isValid = false;
      }

      // Validate message
      const message = document.getElementById('contact-message').value.trim();
      if (!message || message.length < 10) {
        document.querySelector('[data-testid="test-contact-error-message"]').style.display = 'block';
        isValid = false;
      }

      // Show success message if valid
      if (isValid) {
        document.querySelector('[data-testid="test-contact-success"]').style.display = 'block';
        form.reset();
      }
    });
});
