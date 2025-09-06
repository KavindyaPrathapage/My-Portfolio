// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Form submission - UPDATED VERSION
document.getElementById('contactForm').addEventListener('submit', function(e) {
    // Let Formspree handle the submission, don't prevent default behavior
    // You can add a loading indicator here if you want
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;
    
    // Form will be submitted to Formspree which will then redirect
    // You can optionally handle the redirect after submission
});

// Check if URL has success parameter (Formspree redirects to your page with success)
if (window.location.search.includes('success=true')) {
    // Show success message if form was submitted successfully
    alert('Thanks for your message! I will get back to you soon.');
}

// Simple animation for elements when they come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .project-card').forEach(item => {
    observer.observe(item);
});