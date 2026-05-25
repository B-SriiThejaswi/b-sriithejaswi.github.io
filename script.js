// ==========================================================================
// PORTFOLIO INTERACTION ENGINE
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. SMOOTH SCROLLING FOR NAVBAR LINKS
    const links = document.querySelectorAll('.nav-links a, .hero-buttons a, .logo');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. ACTIVE NAVIGATION MENU ITEM ON SCROLL WITH END-OF-PAGE OVERRIDE
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const navbarHeight = document.querySelector('.navbar').offsetHeight + 40;

        // Check if the scroll position is at the very bottom of the document track
        const scrollPosition = window.innerHeight + window.pageYOffset;
        const pageBottomThreshold = document.documentElement.scrollHeight - 10;

        if (scrollPosition >= pageBottomThreshold) {
            currentSectionId = 'resume'; // Instantly highlights resume navbar index at page base
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop - navbarHeight;
                const sectionHeight = section.offsetHeight;
                
                if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                    currentSectionId = section.getAttribute('id');
                }
            });
        }

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });
});