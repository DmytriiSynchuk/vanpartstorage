// Products page functionality for VanPartStorage website

document.addEventListener('DOMContentLoaded', function() {
    initProductOrdering();
    initProductFilters();
    initProductModals();
    initQuoteSystem();
    initProductSearch();
    initBrowserHistoryHandling();
    handleURLParameters();
});

// Product data
const products = {
    'compact-drawer': {
        name: 'Compact Drawer System',
        price: 299,
        category: 'small-parts',
        description: 'Modular drawer system designed for small parts organization. Features 12 individual compartments with adjustable dividers, perfect for screws, bolts, and electrical components.',
        features: ['12 Compartments', 'Aluminum Construction', 'Adjustable Dividers', 'Ball-bearing Slides'],
        specifications: {
            'Material': 'Aircraft-grade Aluminum',
            'Dimensions': '24" x 18" x 6"',
            'Weight': '15 lbs',
            'Capacity': '12 compartments',
            'Installation': 'Tool-free assembly'
        },
        images: ['https://www.gearmate.co.uk/wp-content/uploads/2024/10/DSC0303.jpg'],
        popularity: 95
    },
    'parts-organizer': {
        name: 'Parts Organizer Tray',
        price: 199,
        category: 'small-parts',
        description: 'Portable organizer tray with 24 individual compartments for small parts and fasteners. Features removable dividers and clear lid for easy identification.',
        features: ['24 Compartments', 'Portable Design', 'Clear Lid', 'Removable Dividers'],
        specifications: {
            'Material': 'Heavy-duty Plastic',
            'Dimensions': '16" x 12" x 3"',
            'Weight': '8 lbs',
            'Capacity': '24 compartments',
            'Portability': 'Carry handle included'
        },
        images: ['https://img.lazcdn.com/g/p/cdd9bef37b5d7eb4e52baeec3e5ceeda.jpg_720x720q80.jpg'],
        popularity: 88
    },
    'magnetic-holder': {
        name: 'Magnetic Parts Holder',
        price: 399,
        category: 'small-parts',
        description: 'Heavy-duty magnetic storage system for metal parts and tools. Features 6 magnetic strips with individual compartments and protective coating.',
        features: ['6 Magnetic Strips', 'Heavy Duty', 'Protective Coating', 'Individual Compartments'],
        specifications: {
            'Material': 'Neodymium Magnets',
            'Dimensions': '36" x 4" x 2"',
            'Weight': '12 lbs',
            'Magnetic Force': '50 lbs per strip',
            'Installation': 'Screw mounting'
        },
        images: ['https://ae01.alicdn.com/kf/S29b10e9c20ce4e5da6738b15ab0a2badJ.jpg'],
        popularity: 92
    },
    'tool-hanger': {
        name: 'Tool Hanger System',
        price: 449,
        category: 'tool-organization',
        description: 'Professional tool hanging system with adjustable hooks and mounting rails. Accommodates various tool sizes and shapes with secure locking mechanism.',
        features: ['Adjustable Hooks', 'Secure Locking', 'Powder Coated', 'Multiple Sizes'],
        specifications: {
            'Material': 'Powder-coated Steel',
            'Dimensions': '48" x 6" x 3"',
            'Weight': '20 lbs',
            'Hook Capacity': 'Up to 25 lbs each',
            'Installation': 'Wall mounting'
        },
        images: ['https://images.thdstatic.com/productImages/1c7ef2ee-fd9c-53b4-abb7-c983af71c884/svn/klein-tools-tool-storage-accessories-55921-1d_600.jpg'],
        popularity: 90
    },
    'drill-rack': {
        name: 'Drill Storage Rack',
        price: 349,
        category: 'tool-organization',
        description: 'Specialized rack system for power tools and drills. Features individual slots for different drill sizes, battery charging station, and accessory storage.',
        features: ['Multiple Slots', 'Charging Station', 'Rubber Padding', 'Accessory Storage'],
        specifications: {
            'Material': 'Reinforced Steel',
            'Dimensions': '30" x 18" x 8"',
            'Weight': '25 lbs',
            'Drill Capacity': 'Up to 8 drills',
            'Charging': '4 USB ports'
        },
        images: ['https://m.media-amazon.com/images/I/81fEQF48dIL._UF894,1000_QL80_.jpg'],
        popularity: 85
    },
    'screwdriver-holder': {
        name: 'Screwdriver Holder',
        price: 279,
        category: 'tool-organization',
        description: 'Compact holder system for screwdrivers and hand tools. Features individual slots with magnetic retention and clear labeling system.',
        features: ['Magnetic Retention', 'Clear Labeling', 'Bit Storage', 'Compact Design'],
        specifications: {
            'Material': 'Magnetic Steel',
            'Dimensions': '20" x 6" x 2"',
            'Weight': '6 lbs',
            'Tool Capacity': 'Up to 20 tools',
            'Installation': 'Magnetic mounting'
        },
        images: ['https://m.media-amazon.com/images/I/91eKfRZMxUL._UF350,350_QL80_.jpg'],
        popularity: 87
    },
    'folding-workbench': {
        name: 'Folding Workbench',
        price: 599,
        category: 'workspace-optimization',
        description: 'Heavy-duty folding workbench that transforms your van into a mobile workshop. Features adjustable height, integrated tool storage, and power outlet strip.',
        features: ['Adjustable Height', 'Power Outlets', 'Aircraft Aluminum', 'Folding Design'],
        specifications: {
            'Material': 'Aircraft-grade Aluminum',
            'Dimensions': '48" x 24" x 36" (folded: 6")',
            'Weight': '45 lbs',
            'Load Capacity': '200 lbs',
            'Power': '4 outlets + 2 USB'
        },
        images: ['https://benchsolution.com/wp-content/uploads/2021/11/Bench-Solution_Folding-Garage-Workbench_Workbench-IdealWall-Kit-3-updated.jpg'],
        popularity: 93
    },
    'led-lighting': {
        name: 'LED Lighting Kit',
        price: 199,
        category: 'workspace-optimization',
        description: 'Professional LED lighting system for van workspace illumination. Features 4 adjustable LED strips with dimmer control, motion sensor, and battery backup.',
        features: ['4 LED Strips', 'Dimmer Control', 'Motion Sensor', 'Battery Backup'],
        specifications: {
            'Material': 'Aluminum + LED',
            'Dimensions': '4 x 24" strips',
            'Weight': '8 lbs',
            'Brightness': '2000 lumens total',
            'Power': '12V DC'
        },
        images: ['https://m.media-amazon.com/images/I/71AAbZzfX8L._UF894,1000_QL80_.jpg'],
        popularity: 89
    },
    'power-outlet': {
        name: 'Power Outlet Strip',
        price: 329,
        category: 'workspace-optimization',
        description: 'Heavy-duty power distribution system with 8 outlets and USB charging ports. Features surge protection, weather-resistant design, and easy mounting options.',
        features: ['8 Outlets', 'USB Charging', 'Surge Protection', 'Weather Resistant'],
        specifications: {
            'Material': 'Weather-resistant Plastic',
            'Dimensions': '24" x 4" x 2"',
            'Weight': '3 lbs',
            'Power': '15A total capacity',
            'USB Ports': '4 x 2.4A'
        },
        images: ['https://m.media-amazon.com/images/I/81yUWSF2JdL._UF1000,1000_QL80_.jpg'],
        popularity: 86
    },
    'custom-system': {
        name: 'Custom Van System',
        price: 899,
        category: 'custom-solutions',
        description: 'Bespoke storage system tailored to your specific van model and trade requirements. Includes consultation, custom design, and professional installation.',
        features: ['Custom Design', 'Professional Installation', 'Consultation Included', 'Tailored Solution'],
        specifications: {
            'Material': 'Custom selection',
            'Dimensions': 'Van-specific',
            'Weight': 'Variable',
            'Installation': 'Professional included',
            'Warranty': 'Lifetime'
        },
        images: ['https://www.gearmate.co.uk/wp-content/uploads/2024/10/DSC0305.jpg'],
        popularity: 94
    },
    'conversion-kit': {
        name: 'Van Conversion Kit',
        price: 699,
        category: 'custom-solutions',
        description: 'Complete conversion kit for transforming your van into a professional mobile workshop. Includes all essential storage components, lighting, power systems, and detailed installation guide.',
        features: ['Complete Kit', 'Installation Guide', 'Universal Fit', 'All Components'],
        specifications: {
            'Material': 'Mixed materials',
            'Dimensions': 'Van-specific',
            'Weight': '150 lbs total',
            'Components': '15+ items',
            'Installation': 'DIY with guide'
        },
        images: ['https://nevankit.com/wp-content/uploads/2024/12/20250412_152519-1-e1744622256381.jpg'],
        popularity: 91
    },
    'premium-workspace': {
        name: 'Premium Workspace System',
        price: 1299,
        category: 'custom-solutions',
        description: 'Ultimate mobile workspace solution with integrated storage, workbench, lighting, and power systems. Features premium materials, advanced organization features, and professional installation.',
        features: ['Premium Materials', 'Advanced Features', 'Professional Grade', 'Complete System'],
        specifications: {
            'Material': 'Premium aluminum + steel',
            'Dimensions': 'Full van interior',
            'Weight': '200+ lbs',
            'Installation': 'Professional included',
            'Warranty': 'Lifetime + service'
        },
        images: ['https://phpionline.co.uk/wp-content/uploads/bott-Smartvan-12-10-23.jpg'],
        popularity: 88
    }
};

// Initialize product filters
function initProductFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const viewCalculatorBtn = document.getElementById('view-calculator');
    
    // Filter event listeners
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', filterProducts);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', sortProducts);
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
    
    if (viewCalculatorBtn) {
        viewCalculatorBtn.addEventListener('click', openCalculatorModal);
    }
}

// Filter products based on selected criteria
function filterProducts() {
    const categoryFilter = document.getElementById('category-filter').value;
    const priceFilter = document.getElementById('price-filter').value;
    const productCards = document.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    productCards.forEach(card => {
        const category = card.dataset.category;
        const price = parseInt(card.dataset.price);
        let show = true;
        
        // Category filter
        if (categoryFilter && category !== categoryFilter) {
            show = false;
        }
        
        // Price filter
        if (priceFilter && show) {
            switch (priceFilter) {
                case '0-299':
                    if (price >= 300) show = false;
                    break;
                case '300-599':
                    if (price < 300 || price >= 600) show = false;
                    break;
                case '600-999':
                    if (price < 600 || price >= 1000) show = false;
                    break;
                case '1000+':
                    if (price < 1000) show = false;
                    break;
            }
        }
        
        // Show/hide card
        if (show) {
            card.style.display = '';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Update product count
    const countElement = document.getElementById('products-count');
    if (countElement) {
        countElement.textContent = visibleCount;
    }
    
    // Update URL with current filters
    updateURLWithFilters(categoryFilter, priceFilter);
    
    // Track filtering
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Products', 'Filter', `${categoryFilter || 'all'}-${priceFilter || 'all'}`);
    }
}

// Sort products
function sortProducts() {
    const sortBy = document.getElementById('sort-filter').value;
    const productsGrid = document.getElementById('products-grid');
    const productCards = Array.from(productsGrid.querySelectorAll('.product-card'));
    
    productCards.sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.querySelector('.product-title').textContent.localeCompare(b.querySelector('.product-title').textContent);
            
            case 'price-low':
                return parseInt(a.dataset.price) - parseInt(b.dataset.price);
            
            case 'price-high':
                return parseInt(b.dataset.price) - parseInt(a.dataset.price);
            
            case 'popularity':
                return parseInt(b.dataset.popularity) - parseInt(a.dataset.popularity);
            
            case 'newest':
                return new Date(b.dataset.date) - new Date(a.dataset.date);
            
            default:
                return 0;
        }
    });
    
    // Re-append sorted cards
    productCards.forEach(card => {
        productsGrid.appendChild(card);
    });
    
    // Track sorting
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Products', 'Sort', sortBy);
    }
}

// Update URL with current filter parameters
function updateURLWithFilters(categoryFilter, priceFilter) {
    const url = new URL(window.location);
    
    // Clear existing filter parameters
    url.searchParams.delete('category');
    url.searchParams.delete('price');
    
    // Add new parameters if they have values
    if (categoryFilter) {
        url.searchParams.set('category', categoryFilter);
    }
    if (priceFilter) {
        url.searchParams.set('price', priceFilter);
    }
    
    // Update URL without page reload
    window.history.pushState({}, '', url);
}

// Clear all filters
function clearFilters() {
    document.getElementById('category-filter').value = '';
    document.getElementById('price-filter').value = '';
    document.getElementById('sort-filter').value = 'name';
    
    // Show all products (reset inline styles/animation)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.style.display = '';
        card.classList.remove('animate-fadeInUp');
    });
    
    // Update count
    document.getElementById('products-count').textContent = productCards.length;
    
    // Reset sort to original DOM order
    restoreOriginalOrder();
    
    // Update URL and filter indicator
    updateURLWithFilters('', '');
    
    // Track filter clearing
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Products', 'Clear Filters', 'all');
    }
}

// Preserve and restore initial product order
function initProductOrdering() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    const productCards = productsGrid.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        if (!card.dataset.originalIndex) {
            card.dataset.originalIndex = String(index);
        }
    });
}

function restoreOriginalOrder() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    const productCards = Array.from(productsGrid.querySelectorAll('.product-card'));
    productCards
        .sort((a, b) => parseInt(a.dataset.originalIndex || '0') - parseInt(b.dataset.originalIndex || '0'))
        .forEach(card => productsGrid.appendChild(card));
}

// Initialize product modals
function initProductModals() {
    // Modal functionality is handled by the main.js file
}

// Open product modal
function openProductModal(productId) {
    const product = products[productId];
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('modal-product-title');
    const content = document.getElementById('modal-product-content');
    
    title.textContent = product.name;
    content.innerHTML = createProductModalContent(product);
    
    modal.classList.add('show');
    
    // Track modal opening
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Products', 'View Details', productId);
    }
}

// Create product modal content
function createProductModalContent(product) {
    return `
        <div class="product-modal-details">
            <div class="product-modal-image">
                <img src="${product.images[0]}" alt="${product.name}">
            </div>
            <div class="product-modal-info">
                <div class="product-modal-price">$${product.price}</div>
                <div class="product-modal-description">
                    <p>${product.description}</p>
                </div>
                <div class="product-modal-features">
                    <h4>Key Features:</h4>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="product-modal-specifications">
                    <h4>Specifications:</h4>
                    <table>
                        ${Object.entries(product.specifications).map(([key, value]) => 
                            `<tr><td>${key}:</td><td>${value}</td></tr>`
                        ).join('')}
                    </table>
                </div>
                <div class="product-modal-actions">
                    <button class="btn btn-primary" onclick="addToQuote('${Object.keys(products).find(key => products[key] === product)}')">Add to Quote</button>
                    <button class="btn btn-secondary" onclick="requestQuote()">Request Quote</button>
                </div>
            </div>
        </div>
    `;
}

// Close product modal
function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.remove('show');
}

// Initialize quote system
function initQuoteSystem() {
    // Quote functionality
    window.quoteItems = JSON.parse(localStorage.getItem('quoteItems') || '[]');
    updateQuoteSummary();
}

// Add product to quote
function addToQuote(productId) {
    const product = products[productId];
    if (!product) return;
    
    // Check if already in quote
    const existingItem = window.quoteItems.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        window.quoteItems.push({
            id: productId,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('quoteItems', JSON.stringify(window.quoteItems));
    
    // Update quote summary
    updateQuoteSummary();
    
    // Show quote summary
    const quoteSummary = document.getElementById('quote-summary');
    quoteSummary.style.display = 'block';
    
    // Show notification
    if (window.FormHandler) {
        window.FormHandler.showNotification(`${product.name} added to quote`, 'success');
    }
    
    // Track quote addition
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Quote', 'Add Product', productId);
    }
}

// Update quote summary
function updateQuoteSummary() {
    const quoteItems = document.getElementById('quote-items');
    const quoteTotal = document.getElementById('quote-total');
    
    if (!quoteItems || !quoteTotal) return;
    
    let total = 0;
    let itemsHtml = '';
    
    window.quoteItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        itemsHtml += `
            <div class="quote-item">
                <div class="quote-item-info">
                    <span class="quote-item-name">${item.name}</span>
                    <span class="quote-item-quantity">Qty: ${item.quantity}</span>
                </div>
                <div class="quote-item-price">$${itemTotal}</div>
                <button class="quote-item-remove" onclick="removeFromQuote('${item.id}')">&times;</button>
            </div>
        `;
    });
    
    quoteItems.innerHTML = itemsHtml;
    quoteTotal.textContent = `$${total}`;
}

// Remove product from quote
function removeFromQuote(productId) {
    window.quoteItems = window.quoteItems.filter(item => item.id !== productId);
    localStorage.setItem('quoteItems', JSON.stringify(window.quoteItems));
    updateQuoteSummary();
    
    // Hide quote summary if empty
    if (window.quoteItems.length === 0) {
        document.getElementById('quote-summary').style.display = 'none';
    }
}

// Clear quote
function clearQuote() {
    window.quoteItems = [];
    localStorage.setItem('quoteItems', JSON.stringify(window.quoteItems));
    updateQuoteSummary();
    document.getElementById('quote-summary').style.display = 'none';
}

// Request quote
function requestQuote() {
    if (window.quoteItems.length === 0) {
        if (window.FormHandler) {
            window.FormHandler.showNotification('Please add products to your quote first', 'warning');
        }
        return;
    }
    
    // Create quote request form
    const quoteData = {
        items: window.quoteItems,
        total: window.quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date().toISOString()
    };
    
    // Save quote request
    const quoteRequests = JSON.parse(localStorage.getItem('quoteRequests') || '[]');
    quoteRequests.push(quoteData);
    localStorage.setItem('quoteRequests', JSON.stringify(quoteRequests));
    
    // Show success message
    if (window.FormHandler) {
        window.FormHandler.showNotification('Quote request submitted successfully! We\'ll contact you within 24 hours.', 'success');
    }
    
    // Track quote request (before clearing for accurate count)
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Quote', 'Request Quote', quoteData.items.length);
    }

    // Clear quote
    clearQuote();
}

// Close quote summary
function closeQuoteSummary() {
    document.getElementById('quote-summary').style.display = 'none';
}

// Open calculator modal
function openCalculatorModal() {
    const modal = document.getElementById('calculator-modal');
    const widget = document.getElementById('calculator-widget');
    
    // Create calculator widget
    if (window.Calculator) {
        widget.innerHTML = window.Calculator.createCalculatorWidget('price').innerHTML;
        window.Calculator.initPriceCalculator();
    }
    
    modal.classList.add('show');
}

// Close calculator modal
function closeCalculatorModal() {
    document.getElementById('calculator-modal').classList.remove('show');
}

// Initialize product search
function initProductSearch() {
    // Search functionality can be added here
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const productCards = document.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                const title = card.querySelector('.product-title').textContent.toLowerCase();
                const description = card.querySelector('.product-description').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Handle URL parameters for filtering
function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const price = urlParams.get('price');
    
    let hasFilters = false;
    
    // Set category filter if present
    if (category) {
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.value = category;
            hasFilters = true;
        }
    }
    
    // Set price filter if present
    if (price) {
        const priceFilter = document.getElementById('price-filter');
        if (priceFilter) {
            priceFilter.value = price;
            hasFilters = true;
        }
    }
    
    // Apply filters if any were found
    if (hasFilters) {
        filterProducts();
        
        // Track the filters from URL
        if (window.VanPartStorage) {
            window.VanPartStorage.trackEvent('Products', 'Filter from URL', `${category || 'none'}-${price || 'none'}`);
        }
    }
}

// Handle browser back/forward navigation
function initBrowserHistoryHandling() {
    window.addEventListener('popstate', function(event) {
        // Re-apply filters based on current URL
        handleURLParameters();
    });
}

// Export functions
window.ProductHandler = {
    openProductModal,
    closeProductModal,
    addToQuote,
    removeFromQuote,
    clearQuote,
    requestQuote,
    openCalculatorModal,
    closeCalculatorModal,
    handleURLParameters,
    updateURLWithFilters,
    clearFilters
};
