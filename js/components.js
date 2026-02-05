// Sistema de componentes reutilizables para header y footer
(function() {
    'use strict';

    // ============================================
    // COMPONENTE: HEADER
    // ============================================
    const HeaderComponent = {
        template: `
            <header class="header">
                <a href="./index.html" class="header__logo" aria-label="Ir a inicio">
                    <img src="./Img/image_logo_v2.png" alt="Logo Nivora" class="header__logo-image" loading="eager">
                    <div class="header__logo-content">
                        <h1 class="header__title">Nivora</h1>
                        <p class="header__subtitle">Educación Integral para cada etapa del aprendizaje</p>
                    </div>
                </a>

                <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema">
                    <i class="fas fa-moon"></i>
                </button>

                <button class="header__hamburger" id="hamburger" aria-label="Menú" aria-expanded="false">
                    <span class="header__hamburger-line"></span>
                    <span class="header__hamburger-line"></span>
                    <span class="header__hamburger-line"></span>
                </button>
                
                <nav class="header__nav" id="nav">
                    <ul class="header__nav-list">
                        <li class="header__nav-item"><a href="./index.html" class="header__nav-link" data-page="index">Inicio</a></li>
                        <li class="header__nav-item header__nav-item--has-dropdown">
                            <a href="#" class="header__nav-link">Niveles</a>
                            <ul class="header__dropdown-menu">
                                <li class="header__dropdown-item"><a href="./Inicial.html" class="header__dropdown-link" data-page="Inicial">Inicial</a></li>
                                <li class="header__dropdown-item"><a href="./Primaria.html" class="header__dropdown-link" data-page="Primaria">Primaria</a></li>
                                <li class="header__dropdown-item"><a href="./Secundaria.html" class="header__dropdown-link" data-page="Secundaria">Secundaria</a></li>
                            </ul>
                        </li>
                        <li class="header__nav-item header__nav-item--has-dropdown">
                            <a href="#" class="header__nav-link">Servicios</a>
                            <ul class="header__dropdown-menu">
                                <li class="header__dropdown-item"><a href="./Idiomas.html" class="header__dropdown-link" data-page="Idiomas">Centro de Idiomas</a></li>
                                <li class="header__dropdown-item"><a href="./Biblioteca.html" class="header__dropdown-link" data-page="Biblioteca">Biblioteca</a></li>   
                            </ul>
                        </li>
                        <li class="header__nav-item header__nav-item--has-dropdown">
                            <a href="#" class="header__nav-link">Sobre Nosotros</a>
                            <ul class="header__dropdown-menu">
                                <li class="header__dropdown-item"><a href="./Mision.html" class="header__dropdown-link" data-page="Mision">Misión</a></li>
                                <li class="header__dropdown-item"><a href="./Vision.html" class="header__dropdown-link" data-page="Vision">Visión</a></li>
                                <li class="header__dropdown-item"><a href="./Historia.html" class="header__dropdown-link" data-page="Historia">Historia</a></li>
                            </ul>
                        </li>
                        <li class="header__nav-item"><a href="./Blog.html" class="header__nav-link" data-page="Blog">Blog</a></li>
                        <li class="header__nav-item"><a href="./Contacto.html" class="header__nav-link" data-page="Contacto">Contacto</a></li>
                    </ul>
                </nav>
            </header>
        `,
        
        render: function(containerId = 'header-container') {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = this.template;
                this.setActiveLink();
                this.initThemeToggle();
            }
        },
        
        setActiveLink: function() {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            const links = document.querySelectorAll('.header__nav-link, .header__dropdown-link');
            
            links.forEach(link => {
                const linkPage = link.getAttribute('data-page');
                const href = link.getAttribute('href');
                
                if (href && (href.includes(currentPage) || currentPage.includes(linkPage))) {
                    link.classList.add('header__nav-link--active');
                }
            });
        },

        initThemeToggle: function() {
            const themeToggle = document.getElementById('theme-toggle');
            const icon = themeToggle.querySelector('i');
            
            // Cargar tema guardado
            const currentTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            
            // Toggle de tema
            themeToggle.addEventListener('click', () => {
                const theme = document.documentElement.getAttribute('data-theme');
                const newTheme = theme === 'dark' ? 'light' : 'dark';
                
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            });
        }
    };

    // ============================================
    // COMPONENTE: FOOTER
    // ============================================
    const FooterComponent = {
        template: `
            <footer class="footer">
                <div class="footer__grid">
                    <div class="footer__section">
                        <h3 class="footer__section-title">Nuestras Redes Sociales</h3>
                        <ul class="footer__social-list">
                            <li class="footer__social-item">
                                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="footer__social-link footer__social-link--facebook">
                                    <i class="fa-brands fa-facebook" style="color: #1877F2;"></i> Facebook
                                </a>
                            </li>
                            <li class="footer__social-item">
                                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="footer__social-link footer__social-link--instagram">
                                    <i class="fa-brands fa-instagram" style="color: #E1306C;"></i> Instagram
                                </a>
                            </li>
                            <li class="footer__social-item">
                                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="footer__social-link footer__social-link--youtube">
                                    <i class="fa-brands fa-youtube" style="color: #FF0000;"></i> YouTube
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div class="footer__section">
                        <h3 class="footer__section-title">Legal</h3>
                        <ul class="footer__legal-list">
                            <li class="footer__legal-item">
                                <a href="./libro-reclamaciones.html" class="footer__legal-link">
                                   <i class="fa-solid fa-book-open" style="color: #ffffff;"></i> Libro de Reclamaciones
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div class="footer__section">
                        <h3 class="footer__section-title">Ubícanos</h3>
                        <div class="footer__map">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d975.8466407816481!2d-71.5374513708412!3d-16.40904743039419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424ad6fa9f6f99%3A0x7e67b6d04521891b!2sPlaza%20de%20Armas%20de%20Arequipa!5e0!3m2!1ses!2spe!4v1713718403582!5m2!1ses!2spe"  
                                loading="lazy" 
                                referrerpolicy="no-referrer-when-downgrade"
                                title="Mapa de ubicación de Nivora"
                                class="footer__map-iframe">
                            </iframe>
                        </div>
                    </div>
                </div>
                <div class="footer__copyright">
                    <p class="footer__copyright-text">&copy; 2025 Centro Educativo Nivora</p>
                </div>
            </footer>
        `,
        
        render: function(containerId = 'footer-container') {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = this.template;
            }
        }
    };

    // ============================================
    // INICIALIZACIÓN AUTOMÁTICA
    // ============================================
    function initComponents() {
        // Renderizar header si existe el contenedor
        if (document.getElementById('header-container')) {
            HeaderComponent.render();
        }
        
        // Renderizar footer si existe el contenedor
        if (document.getElementById('footer-container')) {
            FooterComponent.render();
        }
    }

    // Inicializar cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initComponents);
    } else {
        initComponents();
    }

    // Exportar componentes para uso manual si es necesario
    window.NivoraComponents = {
        Header: HeaderComponent,
        Footer: FooterComponent,
        init: initComponents
    };
})();
