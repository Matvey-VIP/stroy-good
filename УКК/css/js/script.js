document.addEventListener('DOMContentLoaded', function() {
    
    // Выдвигающиеся подпункты
    const menuHeaders = document.querySelectorAll('.menu-header');
    
    menuHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const targetId = this.getAttribute('data-target');
            const submenu = document.getElementById(targetId);
            
            document.querySelectorAll('.submenu').forEach(menu => {
                if (menu !== submenu && menu.classList.contains('open')) {
                    menu.classList.remove('open');
                    const prevHeader = document.querySelector(`.menu-header[data-target="${menu.id}"]`);
                    if (prevHeader) prevHeader.classList.remove('open');
                }
            });
            
            submenu.classList.toggle('open');
            this.classList.toggle('open');
        });
    });
    
    // Плавная прокрутка
    const submenuLinks = document.querySelectorAll('.submenu-item');
    
    submenuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Активное подсвечивание
    const sections = document.querySelectorAll('.section-block');
    const menuItems = document.querySelectorAll('.submenu-item');
    
    function highlightCurrentSection() {
        let currentSection = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = '#' + section.getAttribute('id');
            }
        });
        
        menuItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentSection) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightCurrentSection);
    highlightCurrentSection();
    
    // Анимация появления
    const animateElements = document.querySelectorAll('.section-block, .info-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
});