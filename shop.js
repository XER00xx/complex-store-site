// Storage keys
const STORAGE_KEYS = {
  user: 'maison-user',
  cart: 'maison-cart',
};

// Product database
const PRODUCTS = [
  {
    id: 1,
    name: 'Giacca Eleganza Supreme',
    category: 'ubrania',
    price: 3800,
    tag: 'BESTSELLER',
    description: 'Skórzana kurtka wykonana z najwyższej klasy włoskiej skóry toskańskiej. Dopasowany krój, idealna na każdą okazję.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Czarny', 'Brązowy', 'Beż'],
  },
  {
    id: 2,
    name: 'Borsa Milanese Midi',
    category: 'akcesoria',
    price: 2450,
    tag: 'NOWA KOLEKCJA',
    description: 'Elegancka torebka damska z przegródkami wewnętrznymi. Zmienia się w wieczorowo-dzienną stylizację.',
    sizes: ['OS'],
    colors: ['Czarny', 'Beż'],
  },
  {
    id: 3,
    name: 'Trousers Prestige Heritage',
    category: 'ubrania',
    price: 1890,
    tag: 'PREMIUM',
    description: 'Spodnie z wełny merino i elastanu. Idealnie leżą i trwają latami dzięki najwyższej jakości materiału.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Czarny', 'Szary', 'Beż'],
  },
  {
    id: 4,
    name: 'Cintura Oro Classica',
    category: 'akcesoria',
    price: 890,
    tag: 'BESTSELLER',
    description: 'Pas skórzany z złoconym sprzętem. Uniwersalna długość, dopasowywana do rozmiaru.',
    sizes: ['OS'],
    colors: ['Czarny', 'Brązowy'],
  },
  {
    id: 5,
    name: 'Sneaker Milano Executive',
    category: 'obuwie',
    price: 1650,
    tag: 'PREMIUM',
    description: 'Minimalistyczne sneakersy z białą włoską skórą i detalami z beżu. Comfort na cały dzień.',
    sizes: ['35', '36', '37', '38', '39', '40', '41', '42'],
    colors: ['Biały', 'Czarny'],
  },
  {
    id: 6,
    name: 'Sciarpa Seta Italiana',
    category: 'akcesoria',
    price: 1200,
    tag: 'NOWA KOLEKCJA',
    description: 'Szal z czystego jedwabiu włoskiego. Drukowany ręcznie włoskim artystom.',
    sizes: ['OS'],
    colors: ['Beż', 'Czarny', 'Bordo'],
  },
  {
    id: 7,
    name: 'Occhiali Sole Vintage',
    category: 'akcesoria',
    price: 950,
    tag: 'BESTSELLER',
    description: 'Okulary przeciwsłoneczne w czasowej ramce acetatu. Soczewki UV400 o najwyższej jakości.',
    sizes: ['OS'],
    colors: ['Czarny', 'Brązowy'],
  },
  {
    id: 8,
    name: 'Zaino Business Premium',
    category: 'akcesoria',
    price: 2100,
    tag: 'PREMIUM',
    description: 'Plecak biznesowy z compartmentami na laptopa. Włoska skóra, hardware ze stopu cynku.',
    sizes: ['OS'],
    colors: ['Czarny', 'Brązowy', 'Szary'],
  },
  {
    id: 9,
    name: 'Shirt Oxford Heritage',
    category: 'ubrania',
    price: 680,
    tag: 'BESTSELLER',
    description: 'Koszula oksford z egipskiej bawełny. Idealna pod marynarkę lub niezależnie.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Biały', 'Błękitny', 'Beż'],
  },
  {
    id: 10,
    name: 'Blazer Sartoria Milano',
    category: 'ubrania',
    price: 3200,
    tag: 'NOWA KOLEKCJA',
    description: 'Marynarka szyta na miarę w Mediolanie. Idealna dla każdego, niezawodna klasyka.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Czarny', 'Granatowy', 'Brązowy'],
  },
  {
    id: 11,
    name: 'Portafoglio Pelle Nera',
    category: 'akcesoria',
    price: 780,
    tag: 'BESTSELLER',
    description: 'Portfel z włoskiej skóry. Kompaktowy z wieloma karmanami na karty.',
    sizes: ['OS'],
    colors: ['Czarny', 'Brązowy'],
  },
  {
    id: 12,
    name: 'Cappotto Lana Merino',
    category: 'ubrania',
    price: 2880,
    tag: 'PREMIUM',
    description: 'Płaszcz z czystej włoskiej wełny merino. Trzyma ciepło i oddycha.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Czarny', 'Szary', 'Camel'],
  },
];

// Shopping cart
const Cart = {
  items: [],
  
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      this.items = raw ? JSON.parse(raw) : [];
    } catch {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(this.items));
  },

  add(productId, size, color, qty) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const key = `${productId}-${size}-${color}`;
    const existing = this.items.find(item => item.key === key);
    
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({
        key,
        productId,
        name: product.name,
        price: product.price,
        size,
        color,
        quantity: qty,
      });
    }
    
    this.save();
    this.updateUI();
  },

  remove(key) {
    this.items = this.items.filter(item => item.key !== key);
    this.save();
    this.updateUI();
  },

  updateQty(key, qty) {
    const item = this.items.find(i => i.key === key);
    if (item) {
      item.quantity = Math.max(1, qty);
      if (item.quantity === 0) this.remove(key);
      else this.save();
      this.updateUI();
    }
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  updateUI() {
    const badge = document.querySelector('[data-cart-count]');
    if (badge) badge.textContent = String(this.getCount());
  },

  clear() {
    this.items = [];
    this.save();
    this.updateUI();
  },
};

// User auth
const Auth = {
  user: null,

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.user);
      this.user = raw ? JSON.parse(raw) : null;
    } catch {
      this.user = null;
    }
  },

  logout() {
    this.user = null;
    localStorage.removeItem(STORAGE_KEYS.user);
  },

  updateUI() {
    const link = document.querySelector('[data-profile-link]');
    if (link) {
      link.textContent = this.user ? `Profil (${this.user.name})` : 'Konto';
    }
  },
};

// Modal management
const Modal = {
  isOpen: false,

  open() {
    const modal = document.querySelector('[data-product-modal]');
    if (modal) {
      modal.classList.add('open');
      this.isOpen = true;
    }
  },

  close() {
    const modal = document.querySelector('[data-product-modal]');
    if (modal) {
      modal.classList.remove('open');
      this.isOpen = false;
    }
  },

  show(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const modal = document.querySelector('[data-product-modal]');
    modal.querySelector('[data-modal-tag]').textContent = product.tag;
    modal.querySelector('[data-modal-title]').textContent = product.name;
    modal.querySelector('[data-modal-price]').textContent = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(product.price);
    modal.querySelector('[data-modal-description]').textContent = product.description;

    // Update size options
    const sizeSelect = modal.querySelector('[data-modal-size]');
    sizeSelect.innerHTML = '<option value="">Wybierz rozmiar</option>';
    product.sizes.forEach(size => {
      const option = document.createElement('option');
      option.value = size;
      option.textContent = size;
      sizeSelect.appendChild(option);
    });

    // Update color options
    const colorSelect = modal.querySelector('[data-modal-color]');
    colorSelect.innerHTML = '<option value="">Wybierz kolor</option>';
    product.colors.forEach(color => {
      const option = document.createElement('option');
      option.value = color;
      option.textContent = color;
      colorSelect.appendChild(option);
    });

    // Reset quantity
    const qtyInput = modal.querySelector('[data-qty-input]');
    qtyInput.value = 1;
    this.updateTotal(product.price);

    // Store product ID for later
    modal.dataset.productId = productId;

    this.open();
  },

  updateTotal(price) {
    const modal = document.querySelector('[data-product-modal]');
    const qty = parseInt(modal.querySelector('[data-qty-input]').value) || 1;
    const total = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(price * qty);
    modal.querySelector('[data-modal-total]').textContent = total;
  },
};

// Product filtering and sorting
const Shop = {
  filters: {
    category: [],
    price: [],
    color: [],
    stock: true,
  },
  sortBy: 'newest',

  getFiltered() {
    return PRODUCTS.filter(product => {
      if (this.filters.category.length && !this.filters.category.includes(product.category)) return false;
      return true;
    }).sort((a, b) => {
      switch (this.sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'popular': return b.id - a.id;
        default: return b.id - a.id;
      }
    });
  },

  render() {
    const grid = document.querySelector('[data-products-grid]');
    const countEl = document.querySelector('[data-product-count]');
    const filtered = this.getFiltered();

    if (countEl) countEl.textContent = filtered.length;

    grid.innerHTML = '';
    filtered.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-image" style="background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%); font-size: 4rem;">
          ${product.id % 2 === 0 ? '👜' : '👔'}
        </div>
        <div class="product-info">
          <p class="product-tag">${product.tag}</p>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(product.price)}</p>
        </div>
      `;
      card.addEventListener('click', () => Modal.show(product.id));
      grid.appendChild(card);
    });
  },
};

// Initialize
function init() {
  Cart.load();
  Auth.load();
  Cart.updateUI();
  Auth.updateUI();

  const page = document.body.dataset.page;

  if (page === 'shop') {
    Shop.render();

    // Filters
    document.querySelectorAll('[data-filter]').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        const type = checkbox.dataset.filter;
        const value = checkbox.value;
        
        if (checkbox.checked) {
          if (!Shop.filters[type].includes(value)) {
            Shop.filters[type].push(value);
          }
        } else {
          Shop.filters[type] = Shop.filters[type].filter(v => v !== value);
        }
        
        Shop.render();
      });
    });

    document.querySelector('[data-reset-filters]')?.addEventListener('click', () => {
      Shop.filters = { category: [], price: [], color: [], stock: true };
      document.querySelectorAll('[data-filter]').forEach(cb => cb.checked = false);
      Shop.render();
    });

    document.querySelector('[data-sort-by]')?.addEventListener('change', (e) => {
      Shop.sortBy = e.target.value;
      Shop.render();
    });
  }

  if (page === 'home') {
    const showcase = document.querySelector('.products-showcase');
    if (showcase) {
      PRODUCTS.slice(0, 4).forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
          <div class="product-image" style="background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);">
            ${product.id % 2 === 0 ? '👜' : '👔'}
          </div>
          <div class="product-info">
            <p class="product-tag">${product.tag}</p>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">${new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(product.price)}</p>
          </div>
        `;
        card.addEventListener('click', () => Modal.show(product.id));
        showcase.appendChild(card);
      });
    }
  }

  // Modal handlers
  const modal = document.querySelector('[data-product-modal]');
  if (modal) {
    document.querySelector('[data-modal-close]')?.addEventListener('click', () => Modal.close());
    document.querySelector('[data-product-modal] [data-modal-close]')?.addEventListener('click', () => Modal.close());
    document.querySelector('[data-modal-backdrop]')?.addEventListener('click', () => Modal.close());

    modal.querySelector('[data-qty-minus]')?.addEventListener('click', () => {
      const input = modal.querySelector('[data-qty-input]');
      input.value = Math.max(1, parseInt(input.value) - 1);
      const product = PRODUCTS.find(p => p.id == modal.dataset.productId);
      if (product) Modal.updateTotal(product.price);
    });

    modal.querySelector('[data-qty-plus]')?.addEventListener('click', () => {
      const input = modal.querySelector('[data-qty-input]');
      input.value = parseInt(input.value) + 1;
      const product = PRODUCTS.find(p => p.id == modal.dataset.productId);
      if (product) Modal.updateTotal(product.price);
    });

    modal.querySelector('[data-qty-input]')?.addEventListener('change', () => {
      const product = PRODUCTS.find(p => p.id == modal.dataset.productId);
      if (product) Modal.updateTotal(product.price);
    });

    modal.querySelector('[data-modal-add-cart]')?.addEventListener('click', () => {
      const productId = parseInt(modal.dataset.productId);
      const size = modal.querySelector('[data-modal-size]').value;
      const color = modal.querySelector('[data-modal-color]').value;
      const qty = parseInt(modal.querySelector('[data-qty-input]').value);

      if (!size || !color) {
        alert('Proszę wybrać rozmiar i kolor.');
        return;
      }

      Cart.add(productId, size, color, qty);
      alert('Produkt dodany do koszyka!');
      Modal.close();
    });
  }

  // Newsletter
  document.querySelector('[data-newsletter]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    alert(`Dziękujemy! Wiadomość potwierdzająca została wysłana na ${email}`);
    e.target.reset();
  });
}

document.addEventListener('DOMContentLoaded', init);
