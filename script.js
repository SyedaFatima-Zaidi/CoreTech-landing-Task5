// Smooth scroll effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Simple form handling
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message Sent!");
  this.reset();
});
