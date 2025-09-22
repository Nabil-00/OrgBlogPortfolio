(function() {
  // https://dashboard.emailjs.com/admin/integration
  emailjs.init('YOUR_PUBLIC_KEY'); // YOUR_PUBLIC_KEY
})();

window.onload = function() {
  document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    // these IDs from the previous steps
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
      .then(function() {
        console.log('SUCCESS!');
        alert('Your message has been sent successfully!');
        document.getElementById('contact-form').reset();
      }, function(error) {
        console.log('FAILED...', error);
        alert('Failed to send the message. Please try again later.');
      });
  });

  document.getElementById('newsletter-form').addEventListener('submit', function(event) {
    event.preventDefault();
    // these IDs from the previous steps
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_NEWSLETTER_TEMPLATE_ID', this)
      .then(function() {
        console.log('SUCCESS!');
        alert('You have successfully subscribed to our newsletter!');
        document.getElementById('newsletter-form').reset();
      }, function(error) {
        console.log('FAILED...', error);
        alert('Failed to subscribe. Please try again later.');
      });
  });
}
