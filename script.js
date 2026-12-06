// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// Carousel Functionality
let currentSlide = 0;
const slidesPerView = 4;

function moveCarousel(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;
    
    const totalSlides = carousel.children.length;
    const maxSlide = totalSlides - slidesPerView;
    
    currentSlide += direction;
    
    // Ensure we don't go beyond bounds
    if (currentSlide < 0) {
        currentSlide = 0;
    } else if (currentSlide > maxSlide) {
        currentSlide = maxSlide;
    }
    
    // Move the carousel
    const translateX = -currentSlide * (100 / slidesPerView);
    carousel.style.transform = `translateX(${translateX}%)`;
    
    // Update button states
    updateCarouselButtons(carouselId, currentSlide, maxSlide);
}

function updateCarouselButtons(carouselId, currentSlide, maxSlide) {
    const prevBtn = document.querySelector(`#${carouselId}`).parentElement.querySelector('.prev');
    const nextBtn = document.querySelector(`#${carouselId}`).parentElement.querySelector('.next');
    
    if (prevBtn) {
        prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        prevBtn.style.pointerEvents = currentSlide === 0 ? 'none' : 'auto';
    }
    
    if (nextBtn) {
        nextBtn.style.opacity = currentSlide >= maxSlide ? '0.5' : '1';
        nextBtn.style.pointerEvents = currentSlide >= maxSlide ? 'none' : 'auto';
    }
}

// Initialize carousels
function initializeCarousels() {
    const carousels = document.querySelectorAll('.carousel');
    
    carousels.forEach(carousel => {
        const totalSlides = carousel.children.length;
        const maxSlide = totalSlides - slidesPerView;
        
        // Initialize button states
        updateCarouselButtons(carousel.id, 0, maxSlide);
        
        // Add touch support
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });
        
        carousel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        });
        
        carousel.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const diffX = startX - currentX;
            const threshold = 50;
            
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    // Swipe left - next slide
                    moveCarousel(carousel.id, 1);
                } else {
                    // Swipe right - previous slide
                    moveCarousel(carousel.id, -1);
                }
            }
        });
    });
}

// Initialize all carousels on page load
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for all elements to be rendered
    setTimeout(() => {
        initializeCarousels();
        initializeColorVariants();
        initializeHeaderScroll();
    }, 100);
});

// ========================================
// 📱 HEADER SCROLL EFFECT
// ========================================

function initializeHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (!header) return;
    
    // Garantir que o header sempre tenha a cor correta
    header.style.backgroundColor = 'var(--primary-color)';
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            header.style.backgroundColor = 'var(--primary-color)';
        } else {
            header.classList.remove('scrolled');
            header.style.backgroundColor = 'var(--primary-color)';
        }
    });
}

// ========================================
// 🎨 SISTEMA DE VARIAÇÕES DE CORES
// ========================================

function initializeColorVariants() {
    const colorOptions = document.querySelectorAll('.color-option');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from siblings
            const siblings = this.parentElement.querySelectorAll('.color-option');
            siblings.forEach(sibling => sibling.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Update product name with color
            updateProductNameWithColor(this);
        });
    });
}

function updateProductNameWithColor(colorOption) {
    const productCard = colorOption.closest('.product-card');
    const productName = productCard.querySelector('h3');
    const colorTitle = colorOption.getAttribute('title');
    
    // Get base product name (remove any existing color)
    let baseName = productName.textContent;
    const colorPatterns = ['Preto', 'Azul', 'Vermelho', 'Branco', 'Rosa', 'Roxo', 'Verde'];
    
    colorPatterns.forEach(color => {
        baseName = baseName.replace(` ${color}`, '');
    });
    
    // Update name with selected color
    productName.textContent = `${baseName} ${colorTitle}`;
    
    // Add visual feedback
    productCard.style.transform = 'scale(1.02)';
    setTimeout(() => {
        productCard.style.transform = '';
    }, 200);
}

// FAQ Accordion
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

// Contact Form Handling
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            if (!data.name || !data.email || !data.message) {
                showMessage('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showMessage('Por favor, insira um email válido.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                showMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message function
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success, .error');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;
    
    // Insert before form
    const form = document.getElementById('contactForm');
    if (form) {
        form.parentNode.insertBefore(messageDiv, form);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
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
}

// Header scroll effect
function initializeHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#fff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Intersection Observer for animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .product-card, .process-step');
    animatedElements.forEach(el => observer.observe(el));
}

// Product card hover effects
function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Button click effects
function initializeButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple effect CSS
function addRippleCSS() {
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Responsive carousel adjustments
function adjustCarouselForScreen() {
    const carousels = document.querySelectorAll('.carousel');
    let slidesToShow = 4;
    
    if (window.innerWidth <= 768) {
        slidesToShow = 2;
    }
    if (window.innerWidth <= 480) {
        slidesToShow = 1;
    }
    
    carousels.forEach(carousel => {
        const cards = carousel.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.style.flex = `0 0 calc(${100 / slidesToShow}% - 1rem)`;
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCarousels();
    initializeFAQ();
    initializeContactForm();
    initializeSmoothScrolling();
    initializeHeaderScroll();
    initializeAnimations();
    initializeProductCards();
    initializeButtonEffects();
    addRippleCSS();
    adjustCarouselForScreen();
    
    // Re-adjust carousel on window resize
    window.addEventListener('resize', adjustCarouselForScreen);
});

// Global functions for carousel buttons (called from HTML)
window.moveCarousel = moveCarousel;

// Utility function to show loading states
function showLoading(element) {
    element.classList.add('loading');
}

function hideLoading(element) {
    element.classList.remove('loading');
}

// Utility function to format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Utility function to validate phone number
function isValidPhone(phone) {
    const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return phoneRegex.test(phone);
}

// Add phone mask to phone input
function addPhoneMask() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 11) {
                value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
            } else if (value.length >= 7) {
                value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
            }
            e.target.value = value;
        });
    }
}

// Initialize phone mask
document.addEventListener('DOMContentLoaded', addPhoneMask);

/* ========================================
   🛒 CARRINHO DE COMPRAS - CONFIGURAÇÃO
   ======================================== */

// 🔄 PERSONALIZAR AQUI: Configure as informações da sua loja
const STORE_CONFIG = {
    name: 'Doce Amor',                    // Nome da sua loja
    whatsapp: '5581994201799',            // Seu número do WhatsApp (com código do país)
    currency: 'BRL',                      // Moeda (BRL para Real brasileiro)
    currencySymbol: 'R$'                  // Símbolo da moeda
};

// Carrinho de Compras
let cart = [];
let cartTotal = 0;

// Função para adicionar produto ao carrinho
function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showAddedToCartMessage(name);
}

// Função para remover produto do carrinho
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCartDisplay();
}

// Função para atualizar quantidade
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            updateCartDisplay();
        }
    }
}

// Função para atualizar exibição do carrinho
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartFooter = document.getElementById('cartFooter');
    
    // Atualizar contador - CORRIGIDO: não mostrar 0
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
    
    if (cart.length === 0) {
        // Carrinho vazio
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Seu carrinho está vazio</p>
                <a href="doce-amor.html" class="btn btn-primary">Ver Produtos</a>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        // Mostrar itens do carrinho
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart('${item.name}')" title="Remover">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        // Calcular total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
        cartFooter.style.display = 'block';
    }
}

// Função para abrir carrinho
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay')
