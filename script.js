// Simple contact form feedback
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('formMsg').textContent = "Thanks for contacting us!";
  this.reset();
});
