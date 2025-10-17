// SVG paths for leaves (you can add more variants)
const leafSVG = `
      <svg viewBox="0 0 60 60" fill="none">
        <path d="M30 10 Q40 20, 30 50 Q20 20, 30 10 Z" stroke="#3e6d08ff" stroke-width="2" fill="#3e6d08ff"/>
        <line x1="30" y1="10" x2="30" y2="50" stroke="#382b43" stroke-width="1"/>
      </svg>
    `;
function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}
function createLeaf() {
    // Reduce leaf count on mobile for better performance
    if (window.innerWidth <= 576 && Math.random() > 0.3) {
        return; // Skip creating some leaves on mobile
    }

    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.innerHTML = leafSVG;
    leaf.style.left = randomBetween(0, window.innerWidth - 60) + 'px';
    leaf.style.animationDuration = randomBetween(4, 12) + 's';
    leaf.style.animationDelay = randomBetween(0, 6) + 's';

    // Smaller leaves on mobile
    const scaleMin = window.innerWidth <= 576 ? 0.5 : 0.7;
    const scaleMax = window.innerWidth <= 576 ? 0.8 : 1.2;
    leaf.style.transform = `rotate(${randomBetween(-40, 40)}deg) scale(${randomBetween(scaleMin, scaleMax)})`;

    document.body.appendChild(leaf);
    // Remove the leaf after animation ends
    setTimeout(() => leaf.remove(), 14000);
}
// Create multiple leaves
for (let i = 0; i < 20; i++) {
    setTimeout(createLeaf, i * 700);
}
// Keep making new leaves
setInterval(() => createLeaf(), 1800);


// Collect messages
const messages = [
    "Spedizione gratuita a partire dai 49€ || Campioncini in ogni ordine",
    "REGISTRATI ORA - Scopri i vantaggi e gli sconti riservati agli iscritti, relativi a prodotti selezionati.",
    "Iscriviti alla nostra newsletter"
];

let current = 0;
const msgElem = document.getElementById('signup-message');

function rotateMessage() {
    msgElem.textContent = messages[current];
    current = (current + 1) % messages.length;
}

// Show first message
rotateMessage();

// Change message every 5 seconds
setInterval(rotateMessage, 5000);

// Mouse-Controlled Product Carousel
document.addEventListener('DOMContentLoaded', function () {
    const productGrid = document.querySelector('.product-grid');
    const containerNuoviArrivi = document.querySelector('.containerNuoviArrivi');

    if (!productGrid || !containerNuoviArrivi) return;

    let scrollPosition = 0;
    let isScrolling = false;
    let animationId;

    // Clone products for infinite loop effect
    const originalProducts = Array.from(productGrid.children);
    originalProducts.forEach(product => {
        const clone = product.cloneNode(true);
        productGrid.appendChild(clone);
    });

    function updateCarousel() {
        productGrid.style.transform = `translateX(${scrollPosition}px)`;

        // Calculate product width based on screen size
        let productWidth;
        if (window.innerWidth >= 1200) {
            productWidth = 320 + 40; // Large screens
        } else if (window.innerWidth <= 576) {
            productWidth = 200 + 15; // Mobile screens
        } else {
            productWidth = 280 + 30; // Default
        }

        const totalWidth = originalProducts.length * productWidth;

        // Reset position for infinite loop
        if (scrollPosition <= -totalWidth) {
            scrollPosition = 0;
        } else if (scrollPosition > 0) {
            scrollPosition = -totalWidth;
        }
    }

    function startAutoScroll(direction) {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }

        function animate() {
            scrollPosition += direction * 1.5; // Scroll speed
            updateCarousel();
            animationId = requestAnimationFrame(animate);
        }

        animationId = requestAnimationFrame(animate);
    }

    function stopAutoScroll() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    // Mouse movement event listener
    containerNuoviArrivi.addEventListener('mousemove', function (e) {
        const rect = containerNuoviArrivi.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const containerWidth = rect.width;
        const mousePercent = mouseX / containerWidth;

        // Determine scroll direction and speed based on mouse position
        if (mousePercent < 0.3) {
            // Mouse on left side - scroll left (show previous products)
            const intensity = (0.3 - mousePercent) / 0.3;
            startAutoScroll(2 * intensity);
        } else if (mousePercent > 0.7) {
            // Mouse on right side - scroll right (show next products)
            const intensity = (mousePercent - 0.7) / 0.3;
            startAutoScroll(-2 * intensity);
        } else {
            // Mouse in center - stop scrolling
            stopAutoScroll();
        }
    });

    // Stop scrolling when mouse leaves the container
    containerNuoviArrivi.addEventListener('mouseleave', function () {
        stopAutoScroll();
    });

    // Touch support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    let isTouching = false;

    containerNuoviArrivi.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
        isTouching = true;
        stopAutoScroll();
    });

    containerNuoviArrivi.addEventListener('touchmove', function (e) {
        if (!isTouching) return;

        touchEndX = e.changedTouches[0].screenX;
        const touchDiff = touchStartX - touchEndX;

        // Determine scroll direction based on swipe
        if (Math.abs(touchDiff) > 10) { // Minimum swipe threshold
            if (touchDiff > 0) {
                // Swipe left - scroll right (next products)
                startAutoScroll(-1.5);
            } else {
                // Swipe right - scroll left (previous products)
                startAutoScroll(1.5);
            }
        }
    });

    containerNuoviArrivi.addEventListener('touchend', function () {
        isTouching = false;
        stopAutoScroll();
    });

    // Handle window resize for responsive updates
    window.addEventListener('resize', function () {
        updateCarousel();
    });

    // Initialize carousel
    updateCarousel();

    // Product Selection Functionality
    setupProductSelection();

    // Hamburger Menu Functionality
    setupHamburgerMenu();
});

// Product Selection Function
function setupProductSelection() {
    console.log('Setting up product selection...');

    const productItems = document.querySelectorAll('.product-item');
    const centralControls = document.querySelector('.central-controls');
    const selectedProductName = document.querySelector('.selected-product-name');
    const centralQuantity = document.getElementById('centralQuantity');
    const scopriBtn = document.querySelector('.scopri-btn-central');
    const cartBtn = document.querySelector('.cart-btn-central');
    const modalOverlay = document.getElementById('productModalOverlay');

    console.log('Found elements:', {
        productItems: productItems.length,
        centralControls: !!centralControls,
        selectedProductName: !!selectedProductName,
        modalOverlay: !!modalOverlay
    });

    let selectedProduct = null;

    // Close modal when clicking overlay
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function () {
            closeModal();
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    function closeModal() {
        if (selectedProduct) {
            selectedProduct.classList.remove('selected');

            // Remove dynamic SCOPRI button
            const dynamicScopriBtn = selectedProduct.querySelector('.dynamic-scopri-btn');
            if (dynamicScopriBtn) {
                dynamicScopriBtn.remove();
            }

            selectedProduct = null;
            if (centralControls) centralControls.classList.remove('active');
            if (modalOverlay) modalOverlay.classList.remove('active');
            if (selectedProductName) selectedProductName.textContent = 'Seleziona un prodotto per vedere i dettagli';
            if (scopriBtn) scopriBtn.onclick = null;
            if (cartBtn) cartBtn.onclick = null;
        }
    }

    productItems.forEach((product, index) => {
        console.log(`Adding click listener to product ${index + 1}:`, product.dataset.name);

        product.addEventListener('click', function (e) {
            console.log('=== PRODUCT CLICKED ===');
            console.log('Product:', this.dataset.name);
            console.log('Current classList:', this.className);

            // Prevent default link action for image clicks
            if (e.target.closest('.product-image-hover a')) {
                e.preventDefault();
                console.log('Prevented link default action');
            }

            const isCurrentlySelected = this.classList.contains('selected');
            console.log('Is currently selected:', isCurrentlySelected);

            // Remove selection from all products first
            productItems.forEach(item => {
                item.classList.remove('selected');
                console.log('Removed selected from:', item.dataset.name);
            });

            // Hide modal overlay
            if (modalOverlay) {
                modalOverlay.classList.remove('active');
                console.log('Hidden modal overlay');
            }

            // If this product wasn't selected, select it
            if (!isCurrentlySelected) {
                console.log('*** SELECTING AND CENTERING PRODUCT ***');

                // Show modal overlay first (smooth transition)
                if (modalOverlay) {
                    modalOverlay.classList.add('active');
                    console.log('Showed modal overlay');
                }

                // Small delay for smooth appearance
                setTimeout(() => {
                    // Add selected class (triggers centering animation)
                    this.classList.add('selected');
                    selectedProduct = this;
                    console.log('Added selected class, new classList:', this.className);

                    // Scroll to ensure product is visible (fallback)
                    this.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 50);

                // Create and add SCOPRI button
                const existingScopriBtn = this.querySelector('.dynamic-scopri-btn');
                if (!existingScopriBtn) {
                    const scopriButton = document.createElement('button');
                    scopriButton.className = 'dynamic-scopri-btn';
                    scopriButton.textContent = 'SCOPRI';
                    scopriButton.style.cssText = `
                        position: absolute;
                        bottom: 40px;
                        left: 50%;
                        transform: translateX(-50%);
                        background-color: #8B4513;
                        color: white;
                        padding: 12px 40px;
                        border: none;
                        border-radius: 0;
                        font-weight: 600;
                        font-size: 0.9rem;
                        letter-spacing: 1px;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        z-index: 10000;
                    `;

                    const productName = this.dataset.name;
                    const productLink = this.dataset.link;

                    scopriButton.onclick = (e) => {
                        e.stopPropagation();
                        console.log('Dynamic SCOPRI button clicked for:', productName);
                        window.open(productLink, '_blank');
                    };

                    scopriButton.onmouseover = () => {
                        scopriButton.style.backgroundColor = '#6B3410';
                    };

                    scopriButton.onmouseout = () => {
                        scopriButton.style.backgroundColor = '#8B4513';
                    };

                    this.appendChild(scopriButton);
                }

                // Update central controls
                const productName = this.dataset.name;
                const productPrice = this.dataset.price;
                const productLink = this.dataset.link;

                console.log('Product data:', { productName, productPrice, productLink });

                if (selectedProductName) {
                    selectedProductName.textContent = `${productName} - ${productPrice}`;
                }

                if (centralControls) {
                    centralControls.classList.add('active');
                }
            } else {
                console.log('*** DESELECTING PRODUCT ***');
                // Product was deselected
                selectedProduct = null;
                if (selectedProductName) {
                    selectedProductName.textContent = 'Seleziona un prodotto per vedere i dettagli';
                }
                if (centralControls) {
                    centralControls.classList.remove('active');
                }

                // Reset button functionality
                if (scopriBtn) scopriBtn.onclick = null;
                if (cartBtn) cartBtn.onclick = null;
            }

            console.log('=== END PRODUCT CLICK ===\n');
        });
    });
}

// Hamburger Menu Function
function setupHamburgerMenu() {
    console.log('Setting up hamburger menu...');

    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navbar = document.querySelector('.navbar');
    const body = document.body;

    if (!hamburgerMenu || !navbar) {
        console.log('Hamburger menu elements not found');
        return;
    }

    let isMenuOpen = false;

    // Toggle menu function
    function toggleMenu() {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            // Open menu
            hamburgerMenu.classList.add('active');
            navbar.classList.add('mobile-open');
            body.style.overflow = 'hidden'; // Prevent background scrolling
            console.log('Mobile menu opened');
        } else {
            // Close menu
            hamburgerMenu.classList.remove('active');
            navbar.classList.remove('mobile-open');
            body.style.overflow = 'auto'; // Restore scrolling
            console.log('Mobile menu closed');
        }
    }

    // Close menu function
    function closeMenu() {
        if (isMenuOpen) {
            isMenuOpen = false;
            hamburgerMenu.classList.remove('active');
            navbar.classList.remove('mobile-open');
            body.style.overflow = 'auto';
            console.log('Mobile menu force closed');
        }
    }

    // Hamburger button click event
    hamburgerMenu.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking on menu items (for better UX)
    const navLinks = navbar.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            closeMenu();
        });
    });

    // Close menu when clicking outside (on overlay)
    navbar.addEventListener('click', function (e) {
        if (navbar.classList.contains('mobile-open') && e.target === navbar) {
            closeMenu();
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isMenuOpen) {
            closeMenu();
        }
    });

    // Handle window resize - close menu if screen becomes large
    window.addEventListener('resize', function () {
        if (window.innerWidth > 576 && isMenuOpen) {
            closeMenu();
        }
    });

    console.log('Hamburger menu setup complete');
}