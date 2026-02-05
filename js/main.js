document.addEventListener('DOMContentLoaded', function() {
    // ====================
    // MENÚ HAMBURGUESA MÓVIL
    // ====================
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const overlay = document.createElement('div');
    const body = document.body;
    
    if (hamburger && nav) {
        overlay.id = 'nav-overlay';
        overlay.className = 'nav-overlay';
        body.appendChild(overlay);
        
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-controls', 'nav');
        
        hamburger.addEventListener('click', toggleMenu);
        
        hamburger.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });
        
        overlay.addEventListener('click', closeMenu);
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                closeMenu();
            }
        });
    }
    
    function toggleMenu() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        overlay.classList.toggle('active');
        body.classList.toggle('no-scroll');
        
        hamburger.setAttribute('aria-expanded', !isExpanded);
        
        if (!isExpanded) {
            const firstNavItem = nav.querySelector('a');
            if (firstNavItem) {
                setTimeout(() => firstNavItem.focus(), 100);
            }
        }
    }
    
    function closeMenu() {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        overlay.classList.remove('active');
        body.classList.remove('no-scroll');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
    }
    
    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            // No cerrar si es un enlace con dropdown en móviles
            const parentItem = this.closest('.header__nav-item--has-dropdown');
            if (parentItem && window.innerWidth <= 767 && this.classList.contains('header__nav-link')) {
                e.preventDefault();
                parentItem.classList.toggle('active');
            } else if (nav.classList.contains('active')) {
                closeMenu();
            }
        });
    });
    
    // ====================
    // SUBMENÚS MÓVILES
    // ====================
    const dropdownItems = document.querySelectorAll('.header__nav-item--has-dropdown');
    
    dropdownItems.forEach(item => {
        const link = item.querySelector('.header__nav-link');
        
        // En móviles, hacer click en el enlace principal abre/cierra el submenú
        if (link) {
            link.addEventListener('click', function(e) {
                if (window.innerWidth <= 767) {
                    e.preventDefault();
                    item.classList.toggle('active');
                }
            });
        }
    });
    
    // Cerrar submenús al redimensionar a escritorio
    window.addEventListener('resize', function() {
        if (window.innerWidth > 767) {
            dropdownItems.forEach(item => {
                item.classList.remove('active');
            });
            if (nav.classList.contains('active')) {
                closeMenu();
            }
        }
    });
});
