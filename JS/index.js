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
  const leaf = document.createElement('div');
  leaf.className = 'leaf';
  leaf.innerHTML = leafSVG;
  leaf.style.left = randomBetween(0, window.innerWidth - 60) + 'px';
  leaf.style.animationDuration = randomBetween(4, 12) + 's';
  leaf.style.animationDelay = randomBetween(0, 6) + 's';
  leaf.style.transform = `rotate(${randomBetween(-40, 40)}deg) scale(${randomBetween(0.7, 1.2)})`;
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
setInterval(rotateMessage, 5000)

// Product gallery data
const products = [
  {
    name: "[Celimax] Noni Energy Ampoule Mask",
    description: "Celimax Noni Energy Ampoule Mask è una maschera in tessuto perfetta per lenire e riparare la pelle riducendo i rossori. La formula contiene estratto di frutto noni dalle spiccate proprietà antibatteriche, antinfiammatorie e antiossidanti che aiuta a ridurre i rossori e rinforzare la barriera cutanea.",
    // La formula contiene estratto di frutto noni dalle spiccate proprietà antibatteriche, antinfiammatorie e antiossidanti che aiuta a ridurre i rossori e rinforzare la barriera cutanea.",
    price: 3.50,
    // oldPrice: 4.00,
    image: "../asset/media/products/1.png"
  },
  {
    name: "[VT Cosmetics] Vita-Light Reedle Shot 100 50ml",
    description: "VT Cosmetics Vita-Light Reedle Shot 100 è un trattamento booster diventato super popolare in Corea, arricchito con vitamina C in questa versione.",
    price: 39.90,
    // oldPrice: 45.00,
    image: "../asset/media/products/2.avif"
  },
  {
    name: "[Celimax] Noni Ampoule Calming+Radiance 30ml",
    description: "Celimax Noni Ampoule Calming+Radiance è un siero ipoallergenico lenitivo e riparante ottimo per le pelli sensibili. ",
    // La formula contiene estratto di frutto noni dalle spiccate proprietà antibatteriche, antinfiammatorie e antiossidanti che aiuta a ridurre i rossori e rinforzare la barriera cutanea.
    price: 25.90,
    // oldPrice: 30.00,
    image: "../asset/media/products/3.avif"
  },
  {
    name: "[Isntree] Onion Newpair Clear Pad 60 pad",
    description: "Isntree Onion Newpair Clear Pad sono dei dischetti morbidissimi imbevuti di tonico ottimi per illuminare la pelle e uniformarne la texture. ",
    // La formula contiene l'82% di estratto di cipolla di Muan, un ingrediente dalle forti proprietà battericide, antinfiammatorie e cicatrizzanti.
    price: 23.90,
    // oldPrice: 28.00,
    image: "../asset/media/products/4.avif"
  },
  {
    name: "[VT Cosmetics] Reedle Shot 700",
    description: "VT Cosmetics Reedle Shot 700 è un trattamento booster diventato super popolare in Corea. Si tratta di un trattamento unico nel suo genere perchè pensato con il concetto di portare il 'microneedling a casa'. Il microneedling è un trattamento cosmetico professionale che stimola la rigenerazione cutanea e aiuta ad avere una pelle più liscia, elastica, compatta e luminosa.",
    price: 25.90,
    // oldPrice: 32.00,
    image: "../asset/media/products/5.avif"
  },
  {
    name: "[Beauty of Joseon] Glow Replenishing Rice Milk",
    description: "Beauty of Joseon Glow Replenishing Rice Milk è un tonico viso illuminante e idratante con estratto di riso fermentato e alfa arbutina. Perfetto per uniformare il tono della pelle e donare luminosità naturale.",
    price: 18.90,
    // oldPrice: 22.00,
    image: "../asset/media/products/51.avif"
  }
];

// Product Gallery Implementation
let currentIndex = 0;
let isAnimating = false;

function updateGallery(animated = false) {
  if (isAnimating && animated) return; // Prevent multiple clicks during animation

  // Calculate indices
  const prevIndex = (currentIndex === 0) ? products.length - 1 : currentIndex - 1;
  const nextIndex = (currentIndex === products.length - 1) ? 0 : currentIndex + 1;

  const prevProduct = document.getElementById('prevProduct');
  const mainProduct = document.getElementById('mainProduct');
  const nextProduct = document.getElementById('nextProduct');
  const productInfo = document.getElementById('productInfo');

  if (animated && prevProduct && mainProduct && nextProduct) {
    console.log('Starting animation...'); // Debug log

    // Start fade out animation
    prevProduct.style.opacity = '0';
    prevProduct.style.transform = 'scale(0.95) translateY(10px)';

    mainProduct.style.opacity = '0';
    mainProduct.style.transform = 'scale(0.95) translateY(10px)';

    nextProduct.style.opacity = '0';
    nextProduct.style.transform = 'scale(0.95) translateY(10px)';

    if (productInfo) {
      productInfo.style.opacity = '0.6';
      productInfo.style.transform = 'translateX(-50%) translateY(15px)';
    }

    // Wait for fade out, then update content and fade in
    setTimeout(() => {
      updateProductContent(prevIndex, currentIndex, nextIndex);

      // Fade back in with new content
      setTimeout(() => {
        prevProduct.style.opacity = '0.6'; // Side products are semi-transparent
        prevProduct.style.transform = 'scale(1) translateY(0)';

        mainProduct.style.opacity = '1';
        mainProduct.style.transform = 'scale(1) translateY(0)';

        nextProduct.style.opacity = '0.6'; // Side products are semi-transparent
        nextProduct.style.transform = 'scale(1) translateY(0)';

        if (productInfo) {
          productInfo.style.opacity = '1';
          productInfo.style.transform = 'translateX(-50%) translateY(0)';
        }
      }, 50);

    }, 300);
  } else {
    // No animation, direct update
    updateProductContent(prevIndex, currentIndex, nextIndex);
  }
} function updateProductContent(prevIndex, currentIndex, nextIndex) {
  // Previous product (left side)
  const prevProduct = document.getElementById('prevProduct');
  if (prevProduct) {
    prevProduct.innerHTML = `
      <img src="${products[prevIndex].image}" 
          alt="${products[prevIndex].name}"
          onerror="this.src='../asset/media/products/2.avif'">
      <button class="nav-arrow prev-arrow" id="prevBtn">&#8249;</button>
    `;
  }

  // Main product (center)
  const mainProduct = document.getElementById('mainProduct');
  if (mainProduct) {
    mainProduct.innerHTML = `
      <img src="${products[currentIndex].image}" 
          alt="${products[currentIndex].name}"
          onerror="this.src='../asset/media/products/2.avif'">
    `;
  }

  // Next product (right side)
  const nextProduct = document.getElementById('nextProduct');
  if (nextProduct) {
    nextProduct.innerHTML = `
      <img src="${products[nextIndex].image}" 
          alt="${products[nextIndex].name}"
          onerror="this.src='../asset/media/products/2.avif'">
      <button class="nav-arrow next-arrow" id="nextBtn">&#8250;</button>
    `;
  }

  // Product information
  const productInfo = document.getElementById('productInfo');
  if (productInfo) {
    const current = products[currentIndex];
    const priceHTML = current.oldPrice ?
      `<span class="old-price">${current.oldPrice.toFixed(2)}€</span>
      <span class="new-price">${current.price.toFixed(2)}€</span>` :
      `<span class="new-price">${current.price.toFixed(2)}€</span>`;

    productInfo.innerHTML = `
      <div class="counter">${String(currentIndex + 1).padStart(2, '0')} / ${String(products.length).padStart(2, '0')}</div>
      <h2 class="product-title">${current.name}</h2>
      <div class="product-desc">${current.description}</div>
      <div class="product-prices">
        ${priceHTML}
      </div>
      <button class="discover-btn" onclick="discoverProduct(${currentIndex})">SCOPRI</button>
    `;
  }

  // Add event listeners to navigation arrows
  attachNavListeners();
}

function attachNavListeners() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigateGallery('prev');
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigateGallery('next');
    });
  }
}

function navigateGallery(direction) {
  if (isAnimating) return;

  isAnimating = true;
  console.log('Navigation clicked:', direction); // Debug log

  if (direction === 'next') {
    currentIndex = (currentIndex === products.length - 1) ? 0 : currentIndex + 1;
  } else {
    currentIndex = (currentIndex === 0) ? products.length - 1 : currentIndex - 1;
  }

  // Simple fade animation for the entire gallery
  const galleryContainer = document.querySelector('.gallery-container');
  if (galleryContainer) {
    galleryContainer.style.transition = 'opacity 0.3s ease';
    galleryContainer.style.opacity = '0.3';

    setTimeout(() => {
      // Update content during fade
      updateGallery(false);

      // Fade back in
      galleryContainer.style.opacity = '1';

      setTimeout(() => {
        isAnimating = false;
      }, 300);
    }, 150);
  } else {
    // Fallback if container not found
    updateGallery(false);
    isAnimating = false;
  }
}

function discoverProduct(productIndex) {
  const product = products[productIndex];
  alert(`Scopri di più su: ${product.name}\nPrezzo: ${product.price.toFixed(2)}€\n\nQuesta funzione può essere collegata a una pagina prodotto dettagliata!`);
}

// Auto-advance gallery every 5 seconds (optional)
function startAutoGallery() {
  setInterval(() => {
    if (!isAnimating) {
      navigateGallery('next');
    }
  }, 5000);
}

// Initialize gallery when page loads
function initializeGallery() {
  if (products && products.length > 0) {
    updateGallery(false); // No animation on initial load
    // Uncomment the line below if you want auto-advancing gallery
    // startAutoGallery();
  }
}

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    navigateGallery('prev');
  } else if (e.key === 'ArrowRight') {
    navigateGallery('next');
  }
});

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeGallery);
} else {
  initializeGallery();
}