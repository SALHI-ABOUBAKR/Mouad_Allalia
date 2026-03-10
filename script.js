// Enhanced Navigation with Smooth Scroll Spy
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const navBg = document.querySelector('.nav-links-bg');
    const navContainer = document.querySelector('.nav-links');
    
    // Update the glass capsule position
    function updateSlider() {
        const activeLink = document.querySelector('.nav-links a.active');
        if (activeLink && navBg) {
            // Get the position relative to the nav container
            const containerRect = navContainer.getBoundingClientRect();
            const linkRect = activeLink.getBoundingClientRect();
            
            // Calculate left position relative to container
            const left = linkRect.left - containerRect.left;
            const width = linkRect.width;
            
            navBg.style.left = left + 'px';
            navBg.style.width = width + 'px';
        }
    }
    
    // Initialize - ensure active class on first link and position capsule
    function init() {
        // Make sure first link has active class
        const firstLink = navLinks[0];
        if (firstLink && !document.querySelector('.nav-links a.active')) {
            firstLink.classList.add('active');
        }
        // Position the capsule
        setTimeout(updateSlider, 0);
        setTimeout(updateSlider, 50);
        setTimeout(updateSlider, 200);
    }
    
    init();
    
    // Update on window resize
    window.addEventListener('resize', updateSlider);
    
    // Click handlers for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
            // Update slider
            updateSlider();
            
            // Smooth scroll to section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Scroll spy - track which section is visible
    const sections = document.querySelectorAll('.section');
    
    function onScroll() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const scrollPosition = window.scrollY + (window.innerHeight / 2);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        if (currentSection) {
            const matchingLink = Array.from(navLinks).find(link => 
                link.getAttribute('href') === '#' + currentSection
            );
            
            if (matchingLink && !matchingLink.classList.contains('active')) {
                navLinks.forEach(l => l.classList.remove('active'));
                matchingLink.classList.add('active');
                updateSlider();
            }
        }
    }
    
    // Use requestAnimationFrame for smooth scroll detection
    let isScrolling = false;
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            window.requestAnimationFrame(function() {
                onScroll();
                isScrolling = false;
            });
            isScrolling = true;
        }
    });
    
    // Initial check after page loads
    setTimeout(onScroll, 100);
});

// Project Filtering
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        const cards = document.querySelectorAll('.project-card');

        cards.forEach(card => {
            if (filter === 'all' || card.classList.contains(filter)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
