document.addEventListener('DOMContentLoaded', () => {
    // 0. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });

        // Close menu when a link is clicked
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    // 1. Intersection Observer for Scroll Animations (fade-in-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 2. Simple Carousels
    function initCarousel(trackId, slideSelector) {
        const track = document.getElementById(trackId);
        if (!track) return;
        const slides = document.querySelectorAll(slideSelector);
        if (slides.length === 0) return;

        let currentIndex = 0;
        setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }, 3000); // Change slide every 3 seconds
    }

    initCarousel('gallery-track', '#gallery-track .carousel-slide');
    initCarousel('about-track', '#about-track .about-slide');
    initCarousel('hero-track', '#hero-track .hero-slide');
    initCarousel('mma-track', '#mma-track .mma-slide');
    initCarousel('krav-track', '#krav-track .krav-slide');

    // 3. Stats Counter Animation
    const statsObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                const speed = 100; // lower is faster

                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const inc = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 20);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
                observer.unobserve(entry.target);
            }
        });
    }, statsObserverOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    // 4. Product Size Selection
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.addEventListener('click', function () {
            const parent = this.closest('.product-sizes');
            if (parent) {
                parent.querySelectorAll('.size-option').forEach(sibling => {
                    sibling.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // 5. Calculadora de Tamanhos
    const btnCalcular = document.getElementById('btn-calcular-tamanho');
    if (btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            const cat = document.getElementById('calc-category').value;
            let hVal = document.getElementById('calc-height').value;
            hVal = hVal.replace(',', '.');
            const h = parseFloat(hVal);
            const w = parseFloat(document.getElementById('calc-weight').value);
            const resultBox = document.getElementById('calc-result');
            const resultSize = document.getElementById('result-size');

            if (!h || !w) {
                alert("Por favor, preencha altura e peso corretamente.");
                return;
            }

            let sizeH = -1;
            let sizeW = -1;
            let finalSize = "";

            if (cat === 'adulto') {
                if (h <= 1.60) sizeH = 0;
                else if (h <= 1.70) sizeH = 1;
                else if (h <= 1.80) sizeH = 2;
                else if (h <= 1.90) sizeH = 3;
                else if (h <= 2.00) sizeH = 4;
                else sizeH = 5;

                if (w <= 55) sizeW = 0;
                else if (w <= 65) sizeW = 1;
                else if (w <= 75) sizeW = 2;
                else if (w <= 90) sizeW = 3;
                else if (w <= 110) sizeW = 4;
                else sizeW = 5;

                let recommended = Math.max(sizeH, sizeW);
                if (recommended > 5) recommended = 5;
                finalSize = "A" + recommended;
            } else {
                if (h <= 1.20) sizeH = 0;
                else if (h <= 1.30) sizeH = 1;
                else if (h <= 1.40) sizeH = 2;
                else if (h <= 1.50) sizeH = 3;
                else sizeH = 4;

                if (w <= 35) sizeW = 0;
                else if (w <= 40) sizeW = 1;
                else if (w <= 45) sizeW = 2;
                else if (w <= 55) sizeW = 3;
                else sizeW = 4;

                let recommended = Math.max(sizeH, sizeW);
                if (recommended > 4) recommended = 4;
                finalSize = "M" + recommended;
            }

            resultSize.innerText = finalSize;
            resultBox.classList.remove('hidden');
        });
    }

    // 6. Testimonial Auto-scroll Carousel
    const testimonialTrack = document.querySelector('.testimonial-track');
    if (testimonialTrack) {
        let slideInterval = setInterval(autoScroll, 2000);

        function autoScroll() {
            const maxScrollLeft = testimonialTrack.scrollWidth - testimonialTrack.clientWidth;

            if (testimonialTrack.scrollLeft >= maxScrollLeft - 10) {
                // If at the end, scroll back to start
                testimonialTrack.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                // Scroll right by approximately one card width + gap
                testimonialTrack.scrollBy({ left: 340, behavior: 'smooth' });
            }
        }

        // Pause on hover or touch
        testimonialTrack.addEventListener('mouseenter', () => clearInterval(slideInterval));
        testimonialTrack.addEventListener('touchstart', () => clearInterval(slideInterval));

        // Resume on mouse leave or touch end
        testimonialTrack.addEventListener('mouseleave', () => {
            slideInterval = setInterval(autoScroll, 2000);
        });
        testimonialTrack.addEventListener('touchend', () => {
            slideInterval = setInterval(autoScroll, 2000);
        });
    }

    // 6.5. Store Grab-to-scroll Carousel
    const storeTrack = document.querySelector('.store-catalog');
    if (storeTrack) {
        let isDown = false;
        let startX;
        let scrollLeft;

        storeTrack.addEventListener('mousedown', (e) => {
            isDown = true;
            storeTrack.style.cursor = 'grabbing';
            storeTrack.style.scrollSnapType = 'none';
            startX = e.pageX - storeTrack.offsetLeft;
            scrollLeft = storeTrack.scrollLeft;
        });

        storeTrack.addEventListener('mouseleave', () => {
            isDown = false;
            storeTrack.style.cursor = 'grab';
            storeTrack.style.scrollSnapType = 'x mandatory';
        });

        storeTrack.addEventListener('mouseup', () => {
            isDown = false;
            storeTrack.style.cursor = 'grab';
            storeTrack.style.scrollSnapType = 'x mandatory';
        });

        storeTrack.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - storeTrack.offsetLeft;
            const walk = (x - startX) * 2; 
            storeTrack.scrollLeft = scrollLeft - walk;
        });

        storeTrack.style.cursor = 'grab';
    }

    // 7. Modal Prof Ricardo
    const btnRicardo = document.getElementById('btn-ricardo-modal');
    const modalRicardo = document.getElementById('modal-ricardo');
    const closeRicardo = document.getElementById('close-ricardo-modal');

    if (btnRicardo && modalRicardo && closeRicardo) {
        btnRicardo.addEventListener('click', (e) => {
            e.preventDefault();
            modalRicardo.classList.remove('hidden');
        });

        closeRicardo.addEventListener('click', () => {
            modalRicardo.classList.add('hidden');
        });

        // Close on background click
        modalRicardo.addEventListener('click', (e) => {
            if (e.target === modalRicardo || e.target.classList.contains('prof-modal-overlay')) {
                modalRicardo.classList.add('hidden');
            }
        });

        // Init modal carousel
        const track = document.getElementById('modal-ricardo-track');
        const slides = track ? track.querySelectorAll('.modal-slide') : [];
        if (slides.length > 0) {
            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slides.length;
                track.style.transform = `translateX(-${currentIndex * 100}%)`;
            }, 3000);
        }
    }

    // 8. Modal Prof Michel
    const btnMichel = document.getElementById('btn-michel-modal');
    const modalMichel = document.getElementById('modal-michel');
    const closeMichel = document.getElementById('close-michel-modal');

    if (btnMichel && modalMichel && closeMichel) {
        btnMichel.addEventListener('click', (e) => {
            e.preventDefault();
            modalMichel.classList.remove('hidden');
        });

        closeMichel.addEventListener('click', () => {
            modalMichel.classList.add('hidden');
        });

        // Close on background click
        modalMichel.addEventListener('click', (e) => {
            if (e.target === modalMichel || e.target.classList.contains('prof-modal-overlay')) {
                modalMichel.classList.add('hidden');
            }
        });

        // Init modal carousel
        const trackMichel = document.getElementById('modal-michel-track');
        const slidesMichel = trackMichel ? trackMichel.querySelectorAll('.modal-slide') : [];
        if (slidesMichel.length > 0) {
            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slidesMichel.length;
                trackMichel.style.transform = `translateX(-${currentIndex * 100}%)`;
            }, 3000);
        }
    }

    // 9. Modal Prof Lambriga
    const btnLambriga = document.getElementById('btn-lambriga-modal');
    const modalLambriga = document.getElementById('modal-lambriga');
    const closeLambriga = document.getElementById('close-lambriga-modal');

    if (btnLambriga && modalLambriga && closeLambriga) {
        btnLambriga.addEventListener('click', (e) => {
            e.preventDefault();
            modalLambriga.classList.remove('hidden');
        });

        closeLambriga.addEventListener('click', () => {
            modalLambriga.classList.add('hidden');
        });

        // Close on background click
        modalLambriga.addEventListener('click', (e) => {
            if (e.target === modalLambriga || e.target.classList.contains('prof-modal-overlay')) {
                modalLambriga.classList.add('hidden');
            }
        });

        // Init modal carousel
        const trackLambriga = document.getElementById('modal-lambriga-track');
        const slidesLambriga = trackLambriga ? trackLambriga.querySelectorAll('.modal-slide') : [];
        if (slidesLambriga.length > 0) {
            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slidesLambriga.length;
                trackLambriga.style.transform = `translateX(-${currentIndex * 100}%)`;
            }, 3000);
        }
    }

    // 10. Modal Prof Jonas
    const btnJonas = document.getElementById('btn-jonas-modal');
    const modalJonas = document.getElementById('modal-jonas');
    const closeJonas = document.getElementById('close-jonas-modal');

    if (btnJonas && modalJonas && closeJonas) {
        btnJonas.addEventListener('click', (e) => {
            e.preventDefault();
            modalJonas.classList.remove('hidden');
        });

        closeJonas.addEventListener('click', () => {
            modalJonas.classList.add('hidden');
        });

        // Close on background click
        modalJonas.addEventListener('click', (e) => {
            if (e.target === modalJonas || e.target.classList.contains('prof-modal-overlay')) {
                modalJonas.classList.add('hidden');
            }
        });

        // Init modal carousel
        const trackJonas = document.getElementById('modal-jonas-track');
        const slidesJonas = trackJonas ? trackJonas.querySelectorAll('.modal-slide') : [];
        if (slidesJonas.length > 0) {
            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slidesJonas.length;
                trackJonas.style.transform = `translateX(-${currentIndex * 100}%)`;
            }, 3000);
        }
    }

    // 11. Modal Prof Michael Rei
    const btnMichaelRei = document.getElementById('btn-michael-rei-modal');
    const modalMichaelRei = document.getElementById('modal-michael-rei');
    const closeMichaelRei = document.getElementById('close-michael-rei-modal');

    if (btnMichaelRei && modalMichaelRei && closeMichaelRei) {
        btnMichaelRei.addEventListener('click', (e) => {
            e.preventDefault();
            modalMichaelRei.classList.remove('hidden');
        });

        closeMichaelRei.addEventListener('click', () => {
            modalMichaelRei.classList.add('hidden');
        });

        // Close on background click
        modalMichaelRei.addEventListener('click', (e) => {
            if (e.target === modalMichaelRei || e.target.classList.contains('prof-modal-overlay')) {
                modalMichaelRei.classList.add('hidden');
            }
        });

        // Init modal carousel
        const trackMichaelRei = document.getElementById('modal-michael-rei-track');
        const slidesMichaelRei = trackMichaelRei ? trackMichaelRei.querySelectorAll('.modal-slide') : [];
        if (slidesMichaelRei.length > 0) {
            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slidesMichaelRei.length;
                trackMichaelRei.style.transform = `translateX(-${currentIndex * 100}%)`;
            }, 3000);
        }
    }
    // 12. Modal Prof Cleybton
    const btnCleybton = document.getElementById('btn-cleybton-modal');
    const modalCleybton = document.getElementById('modal-cleybton');
    const closeCleybton = document.getElementById('close-cleybton-modal');

    if (btnCleybton && modalCleybton && closeCleybton) {
        btnCleybton.addEventListener('click', (e) => {
            e.preventDefault();
            modalCleybton.classList.remove('hidden');
        });

        closeCleybton.addEventListener('click', () => {
            modalCleybton.classList.add('hidden');
        });

        // Close on background click
        modalCleybton.addEventListener('click', (e) => {
            if (e.target === modalCleybton || e.target.classList.contains('prof-modal-overlay')) {
                modalCleybton.classList.add('hidden');
            }
        });

        // Init modal carousel
        const trackCleybton = document.getElementById('modal-cleybton-track');
        const slidesCleybton = trackCleybton ? trackCleybton.querySelectorAll('.modal-slide') : [];
        if (slidesCleybton.length > 0) {
            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slidesCleybton.length;
                trackCleybton.style.transform = `translateX(-${currentIndex * 100}%)`;
            }, 3000);
        }
    }

    // 13. Dynamic WhatsApp Messaging for Products
    // a. Color Selection Logic
    const colorDots = document.querySelectorAll('.color-dot');
    colorDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const parent = this.closest('.product-colors');
            if (parent) {
                parent.querySelectorAll('.color-dot').forEach(sibling => sibling.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // b. Buy Button Interception
    const buyButtons = document.querySelectorAll('.product-card .btn-green');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = btn.closest('.product-card');
            if (!card) return;

            const nameEl = card.querySelector('h3');
            if (!nameEl) return;
            const productName = nameEl.innerText;

            const sizeContainer = card.querySelector('.product-sizes');
            let sizeText = null;
            if (sizeContainer) {
                const activeSizeEl = sizeContainer.querySelector('.size-option.active');
                if (activeSizeEl) {
                    sizeText = activeSizeEl.innerText;
                } else if (sizeContainer.querySelectorAll('.size-option').length > 0) {
                    // Prevent default and ask for size if sizes exist but none selected
                    e.preventDefault();
                    alert(`Por favor, selecione um tamanho para o(a) ${productName} antes de continuar.`);
                    return;
                }
            }

            const colorContainer = card.querySelector('.product-colors');
            let colorText = null;
            if (colorContainer) {
                const activeColorEl = colorContainer.querySelector('.color-dot.active');
                if (activeColorEl) {
                    colorText = activeColorEl.getAttribute('title');
                } else if (colorContainer.querySelectorAll('.color-dot').length > 0) {
                     e.preventDefault();
                     alert(`Por favor, selecione uma cor para o(a) ${productName} antes de continuar.`);
                     return;
                }
            }

            // Construct message if validations pass
            e.preventDefault();
            let msg = `Olá! Quero garantir o produto: ${productName}`;
            if (colorText) msg += `, Cor: ${colorText}`;
            if (sizeText) msg += `, Tamanho: ${sizeText}`;
            
            const encodedMsg = encodeURIComponent(msg);
            const phone = "558188625722";
            window.open(`https://wa.me/${phone}?text=${encodedMsg}`, '_blank');
        });
    });
});
