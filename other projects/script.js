// Initialize EmailJS
(function() {
  emailjs.init("YOUR_PUBLIC_KEY"); // replace with your EmailJS Public Key
})();

document.getElementById("visa-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      document.getElementById("status").textContent = "✅ Application submitted successfully!";
      this.reset();
    }, (err) => {
      document.getElementById("status").textContent = "❌ Failed to send. Try again.";
      console.error(err);
    });
});
