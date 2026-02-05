# Nivora - Centro Educativo

Sitio web institucional para centro educativo. Implementa prácticas de desarrollo web con diseño responsivo, modo oscuro y animaciones fluidas.

## Descripción del Proyecto

Nivora es un sitio web completo que ofrece información detallada sobre sus servicios, niveles educativos, instalaciones y programas académicos.

## Características Principales

### Diseño y UX
- Interfaz moderna con sistema de colores personalizado (púrpura y verde lima)
- Modo oscuro completo con toggle en todas las páginas
- Diseño totalmente responsivo (móvil, tablet y desktop)
- Animaciones y transiciones suaves
- Efectos de scroll reveal para contenido
- Carrusel automático en página principal
- Sistema de navegación consistente con header y footer dinámicos

### Funcionalidades
- Blog educativo con modales informativos
- Sistema de modales para inscripciones de cursos de idiomas
- Formularios de contacto y libro de reclamaciones
- Galerías interactivas de recursos y actividades
- Timeline visual en página de historia
- Cards animadas con gradientes y efectos hover
- Video embebido con controles personalizados

### Páginas Incluidas
- **index.html** - Página principal con carrusel y resumen de servicios
- **Inicial.html** - Información sobre educación inicial (3-5 años)
- **Primaria.html** - Detalles de educación primaria (1° a 6° grado)
- **Secundaria.html** - Información de educación secundaria (1° a 5° año)
- **Blog.html** - Blog educativo con artículos
- **Biblioteca.html** - Servicios y recursos de la biblioteca
- **Idiomas.html** - Centro de idiomas con modalidades de cursos
- **Contacto.html** - Formulario de contacto
- **libro-reclamaciones.html** - Sistema de quejas y sugerencias
- **Mision.html** - Misión institucional y filosofía educativa
- **Vision.html** - Visión y objetivos a futuro
- **Historia.html** - Historia y evolución del centro educativo

## Estructura del Proyecto

```
Nivora-main/
├── css/
│   ├── animations.css        # Animaciones y efectos visuales
│   ├── base.css             # Estilos base y reset
│   ├── biblioteca.css       # Estilos página biblioteca (930 líneas)
│   ├── buttons.css          # Sistema de botones
│   ├── cards.css            # Tarjetas y componentes
│   ├── carousel.css         # Carrusel de banners
│   ├── color.css            # Paleta de colores y variables
│   ├── componentes.css      # Componentes reutilizables
│   ├── dark-mode.css        # Modo oscuro (522 líneas)
│   ├── footer.css           # Footer
│   ├── formulario.css       # Estilos de formularios
│   ├── header.css           # Header y navegación
│   ├── historia.css         # Página historia con timeline
│   ├── layout.css           # Layouts y grids
│   ├── mision.css           # Página misión
│   ├── responsive.css       # Media queries (829 líneas)
│   ├── scroll-effects.css   # Efectos de scroll
│   ├── tipografia.css       # Tipografía
│   ├── utilidades.css       # Clases utilitarias
│   └── vision.css           # Página visión
├── js/
│   ├── blog.js              # Funcionalidad del blog
│   ├── Carrusel.js          # Carrusel automático
│   ├── components.js        # Header y footer dinámicos
│   ├── formularios.js       # Validación de formularios
│   ├── main.js              # Script principal
│   ├── modals.js            # Sistema de modales (811 líneas)
│   ├── scroll-effects.js    # Efectos reveal on scroll
│   └── video.js             # Control de video
├── Img/                     # Imágenes y recursos gráficos
├── video/                   # Videos
└── *.html                   # 12 páginas HTML

## Tecnologías Utilizadas

### Frontend
- **HTML5** - Semántico y accesible con etiquetas ARIA
- **CSS3** - Variables CSS, Grid, Flexbox, animaciones
- **JavaScript ES6+** - Módulos, async/await, DOM manipulation

### Librerías y Frameworks
- **Font Awesome 6.5.0** - Iconos vectoriales
- **Google Fonts** - Tipografía personalizada

### Características CSS
- 20 archivos CSS modulares (4,500+ líneas totales)
- Sistema de variables CSS para colores y espaciados
- Animaciones keyframe personalizadas (fadeIn, pulse, shimmer, gradients)
- Grid y Flexbox para layouts responsivos
- Modo oscuro completo con gradientes vibrantes
- Media queries para 3 breakpoints (móvil, tablet, desktop)

### Características JavaScript
- Sistema de componentes reutilizables (header/footer dinámicos)
- Gestión de modales con múltiples estados
- Scroll reveal animations con Intersection Observer
- Toggle de modo oscuro persistente (localStorage)
- Carrusel automático con controles
- Validación de formularios
- Sistema de navegación con menú hamburguesa en móvil

## Paleta de Colores

### Modo Claro
- **Primario**: #6b54f0 (Púrpura)
- **Secundario**: #b8e540 (Verde lima)
- **Acentos**: #f59e0b (Naranja), #ec4899 (Rosa), #f97316 (Rojo-naranja)

### Modo Oscuro
- **Fondos**: #0f0e1a, #1a1625, #252035
- **Primario**: #8570f5 (Púrpura claro)
- **Secundario**: #ffd54f (Amarillo) - mejorado para contraste
- **Texto**: #e8e6f0 (Gris claro)

## Animaciones Destacadas

### Biblioteca
- 10 partículas flotantes con delays escalonados
- Stat cards con shimmer effect
- Activity cards con gradientes animados en bordes
- Service items con efecto radial wave

### Misión/Visión/Historia
- Hero sections con gradientes animados (300% background)
- Cards con efectos float y pulse en iconos
- Timeline con slideIn alternado (izquierda/derecha)
- Testimonials con efectos de brillo (shimmer)

### Generales
- Scroll reveal con fade, slide y scale
- Hover effects con transformaciones 3D
- Skeleton loading para carga de contenido
- Ripple effects en interacciones

## Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Editor de código (VS Code recomendado)
- Live Server (opcional, para desarrollo)

### Iniciar Proyecto

1. Clonar o descargar el repositorio

2. Abrir el proyecto:
```bash
cd "Nivora-main"
```

3. Abrir en navegador:
   - Doble clic en `index.html`
   - O usar Live Server en VS Code (clic derecho > Open with Live Server)

### Desarrollo

El proyecto usa una arquitectura modular con CSS y JavaScript separados por funcionalidad. Para modificar:

- **Colores**: Editar `css/color.css`
- **Componentes**: Editar archivos en `css/` según componente
- **Modo oscuro**: Editar `css/dark-mode.css`
- **Responsive**: Editar `css/responsive.css`
- **JavaScript**: Editar archivos en `js/` según funcionalidad

## Optimizaciones Implementadas

### Performance
- Preload de CSS
- Carga diferida de recursos (noscript fallback)
- Lazy loading en imágenes
- CSS modular para mejor cache
- Minificación de comentarios

### SEO
- Meta tags descriptivos en todas las páginas
- Open Graph para redes sociales
- Favicon personalizado
- Títulos únicos por página
- Estructura semántica HTML5

### Accesibilidad
- ARIA labels en elementos interactivos
- Navegación por teclado
- Focus indicators visibles
- Contraste mejorado en modo oscuro (WCAG AA)
- Alt text en imágenes

### UX
- Navegación consistente con componentes dinámicos
- Feedback visual en interacciones
- Estados de hover, focus y active
- Transiciones suaves
- Indicadores de carga

## Sistema de Modales

El proyecto incluye un sistema completo de modales para:

### Blog
- Modal de artículos con tips expandibles
- Contenido scrolleable
- Metadata de autor, fecha y categoría

### Idiomas
- Selección de paquetes de cursos
- Formulario de inscripción
- Confirmación con detalles del curso
- 4 modalidades: Presencial, Virtual, Intensivo, Exámenes

### Características
- Cierre con ESC, click fuera o botón X
- Animaciones de entrada/salida
- Prevención de scroll del body
- Contenido HTML personalizable

## Navegación

### Header Dinámico
- Logo clickeable que redirige al inicio
- Menú de navegación con dropdowns
- Toggle de modo oscuro alineado a la derecha
- Menú hamburguesa en móvil
- Sticky header con efecto de scroll

### Footer Dinámico
- Información de contacto
- Enlaces rápidos
- Redes sociales
- Copyright y políticas

## Breakpoints Responsivos

```css
/* Móvil */
@media (max-width: 767px) { ... }

/* Tablet */
@media (min-width: 768px) and (max-width: 1024px) { ... }

/* Desktop */
@media (min-width: 1025px) { ... }
    // ...
}
```

