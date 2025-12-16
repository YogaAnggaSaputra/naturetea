        // LOADING SCREEN
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loading-screen').classList.add('hidden');
            }, 100);
        });

        // PARTICLES
        function createParticles() {
            const container = document.getElementById('particles-js');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const size = Math.random() * 10 + 5;
                const left = Math.random() * 100;
                const delay = Math.random() * 10;
                const duration = Math.random() * 10 + 15;
                
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = left + '%';
                particle.style.background = `rgba(43, 122, 11, ${Math.random() * 0.3 + 0.1})`;
                particle.style.animation = `float-particle ${duration}s linear ${delay}s infinite`;
                
                container.appendChild(particle);
            }
        }
        createParticles();

        // DARK MODE
        function toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            const btn = document.getElementById('darkModeBtn');
            btn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        }

        // Load dark mode preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
            document.getElementById('darkModeBtn').textContent = '☀️';
        }

        // HAMBURGER MENU
        function toggleMenu() {
            const menu = document.getElementById('mobileMenu');
            const hamburger = document.querySelector('.hamburger');
            menu.classList.toggle('active');
            hamburger.classList.toggle('active');
        }

        // HEADER SCROLL
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // SMOOTH SCROLL
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // SCROLL REVEAL
        const revealElements = document.querySelectorAll('.reveal-element');
        
        const revealOnScroll = () => {
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (elementTop < windowHeight - 100) {
                    element.classList.add('active');
                }
            });
        };
        
        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();

        // HERO ANIMATIONS
        setTimeout(() => {
            document.querySelector('.hero-text').classList.add('reveal');
            document.querySelector('.hero-img-container').classList.add('reveal');
            
            setTimeout(() => {
                document.querySelectorAll('.feature-badge').forEach(badge => {
                    badge.classList.add('reveal');
                });
            }, 500);
        }, 100);

        // COUNTER ANIMATION
        const counters = document.querySelectorAll('.stat-number');
        let counterStarted = false;

        const startCounter = () => {
            if (counterStarted) return;
            
            const statsSection = document.querySelector('.stats-section');
            const statsTop = statsSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (statsTop < windowHeight - 100) {
                counterStarted = true;
                
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                });
            }
        };
        
        window.addEventListener('scroll', startCounter);

        // 3D TILT CARDS
        const cards = document.querySelectorAll('.card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
            });
        });

        // TESTIMONIAL SLIDER
        let currentTestimonial = 0;
        const testimonials = document.querySelectorAll('.testimonial-item');
        const testimonialDots = document.querySelectorAll('.testimonial-dot');

        function showTestimonial(index) {
            testimonials.forEach((item, i) => {
                item.classList.remove('active');
                testimonialDots[i].classList.remove('active');
            });
            testimonials[index].classList.add('active');
            testimonialDots[index].classList.add('active');
            currentTestimonial = index;
        }

        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);

        // FAQ TOGGLE
        function toggleFaq(element) {
            const faqItem = element.parentElement;
            faqItem.classList.toggle('active');
        }

        // ORDER FORM
        document.getElementById('orderForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.elements[0].value;
            const phone = this.elements[1].value;
            const product = this.elements[2].value;
            const quantity = this.elements[3].value;
            const address = this.elements[4].value;
            const notes = this.elements[5].value;
            
            const message = `Halo, saya ingin memesan:%0A%0ANama: ${name}%0ANo HP: ${phone}%0AProduk: ${product}%0AJumlah: ${quantity}%0AAlamat: ${address}%0ACatatan: ${notes}`;
            
            window.open(`https://wa.me/6281311306431?text=${message}`, '_blank');
        });

        // COUNTDOWN TIMER
        function updateCountdown() {
            const now = new Date();
            const end = new Date();
            end.setHours(23, 59, 59, 999);
            
            const diff = end - now;
            
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        }
        
        setInterval(updateCountdown, 1000);
        updateCountdown();

        // PROMO POPUP
        setTimeout(() => {
            document.getElementById('promoPopup').classList.add('show');
        }, 3000);

        function closePromo() {
            document.getElementById('promoPopup').classList.remove('show');
        }

        // NOTIFICATION TOAST
        function showNotification() {
            const toast = document.getElementById('notifToast');
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }

        setInterval(showNotification, 15000);
        setTimeout(showNotification, 5000);