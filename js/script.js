// Quick IC Fix - Presentation Website
// Script for interactivity and animations

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for CTA button
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Google Maps link already works via href
            console.log('CTA button clicked');
        });
    });

    // Scroll animations
    observeElements();
});

// Intersection Observer for animations
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, options);

    // Observe all sections
    document.querySelectorAll('.moved-section, .services-gallery, .cta-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Utility object for future Svelte migration
window.quickICFixApp = {
    version: '1.0.0',
    company: 'QUICKICFIX TECHNOLOGIES PRIVATE LIMITED',
    address: {
        street: 'No 12-1st Floor, Athipattan Street',
        area: 'Mount Road',
        city: 'Chennai',
        zip: '600002'
    },
    newAddress: {
        street: 'No. 12, Lakshmi Complex, First Floor',
        area: 'Athipattan Street, Mount Road',
        city: 'Chennai',
        zip: '600002',
        landmark: 'Opp to Jai Complex'
    },
    contact: {
        phone: '99626 26222',
        gstin: '33AABCQ3361N1ZB',
        cin: 'U62099TN2026PTC198755'
    },
    tagline: 'we understand your mobile'
};

console.log('Quick IC Fix Presentation Site v' + window.quickICFixApp.version);
