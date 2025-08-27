// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Main JS loaded');

    // Quick fade-in for main sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.opacity = 1;
            section.style.transform = 'translateY(0)';
            section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        }, index * 200); // stagger fade-in
    });
});
