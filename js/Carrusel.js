document.addEventListener('DOMContentLoaded', function() {
    const carouselTrack = document.querySelector('.carousel__track');
    const slides = document.querySelectorAll('.carousel__slide');
    const controls = document.querySelectorAll('.carousel__control');
    const carousel = document.querySelector('.carousel');
    const prevBtn = document.querySelector('.carousel__nav--prev');
    const nextBtn = document.querySelector('.carousel__nav--next');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let slideInterval;
    const intervalTime = 5000; // 5 segundos
    let progressInterval;
    
    function goToSlide(index, direction = 'next') {
        if (index < 0) index = slideCount - 1;
        else if (index >= slideCount) index = 0;
        
        // Remover clase active de todos los slides
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Cálculo dinámico basado en el número de slides
        carouselTrack.style.transform = `translateX(-${index * (100 / slideCount)}%)`;
        
        // Actualizar controles
        controls.forEach(control => control.classList.remove('active'));
        controls[index].classList.add('active');
        
        // Agregar clase active al slide actual
        slides[index].classList.add('active');
        
        currentSlide = index;
        
        // Reiniciar barra de progreso
        resetProgress();
    }
    
    function nextSlide() {
        goToSlide(currentSlide + 1, 'next');
    }
    
    function prevSlide() {
        goToSlide(currentSlide - 1, 'prev');
    }
    
    function startCarousel() {
        stopCarousel(); 
        slideInterval = setInterval(nextSlide, intervalTime);
        startProgress();
    }
    
    function stopCarousel() {
        clearInterval(slideInterval);
        stopProgress();
    }
    
    // Barra de progreso
    function startProgress() {
        let progress = 0;
        const progressBar = document.querySelector('.carousel__progress');
        
        stopProgress();
        
        progressInterval = setInterval(() => {
            progress += 100 / (intervalTime / 50);
            if (progressBar) {
                progressBar.style.width = `${Math.min(progress, 100)}%`;
            }
            if (progress >= 100) {
                progress = 0;
            }
        }, 50);
    }
    
    function stopProgress() {
        clearInterval(progressInterval);
    }
    
    function resetProgress() {
        const progressBar = document.querySelector('.carousel__progress');
        if (progressBar) {
            progressBar.style.width = '0%';
        }
    }
    
    // Event listeners para controles
    controls.forEach((control, index) => {
        control.addEventListener('click', () => {
            stopCarousel();
            goToSlide(index);
            startCarousel();
        });
    });
    
    // Event listeners para flechas
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopCarousel();
            prevSlide();
            startCarousel();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopCarousel();
            nextSlide();
            startCarousel();
        });
    }
    
    // Pausar en hover
    carousel.addEventListener('mouseenter', stopCarousel);
    carousel.addEventListener('mouseleave', startCarousel);
    
    // Soporte para teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            stopCarousel();
            prevSlide();
            startCarousel();
        } else if (e.key === 'ArrowRight') {
            stopCarousel();
            nextSlide();
            startCarousel();
        }
    });
    
    // Soporte para gestos táctiles
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            // Swipe left
            stopCarousel();
            nextSlide();
            startCarousel();
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right
            stopCarousel();
            prevSlide();
            startCarousel();
        }
    }
    
    // Inicializar
    startCarousel();
    controls[0].classList.add('active');
    slides[0].classList.add('active');
});