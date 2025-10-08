// Price calculator functionality for VanPartStorage website

document.addEventListener('DOMContentLoaded', function() {
    initPriceCalculator();
    initStorageCalculator();
    initToolCalculator();
});

// Main price calculator
function initPriceCalculator() {
    const calculatorForm = document.getElementById('price-calculator');
    if (!calculatorForm) return;
    
    const vanTypeSelect = document.getElementById('van-type');
    const storageTypeSelect = document.getElementById('storage-type');
    const additionalOptions = document.querySelectorAll('input[name="additional-options"]');
    const resultDisplay = document.getElementById('price-result');
    const totalDisplay = document.getElementById('total-price');
    
    // Base prices for different van types
    const basePrices = {
        'transit': 299,
        'sprinter': 399,
        'promaster': 349,
        'custom': 499
    };
    
    // Storage type multipliers
    const storageMultipliers = {
        'small-parts': 1.0,
        'tool-organization': 1.2,
        'workspace-optimization': 1.5,
        'custom-solution': 2.0
    };
    
    // Additional options prices
    const additionalPrices = {
        'lighting': 150,
        'power-outlets': 200,
        'workbench': 300,
        'magnetic-strips': 50,
        'drawer-locks': 75,
        'custom-color': 100
    };
    
    function calculatePrice() {
        const vanType = vanTypeSelect.value;
        const storageType = storageTypeSelect.value;
        
        if (!vanType || !storageType) {
            resultDisplay.textContent = 'Please select van type and storage type';
            totalDisplay.textContent = '';
            return;
        }
        
        let basePrice = basePrices[vanType] || 0;
        let multiplier = storageMultipliers[storageType] || 1;
        let additionalCost = 0;
        
        // Calculate additional options
        additionalOptions.forEach(option => {
            if (option.checked) {
                additionalCost += additionalPrices[option.value] || 0;
            }
        });
        
        const subtotal = basePrice * multiplier;
        const total = subtotal + additionalCost;
        
        // Display results
        resultDisplay.innerHTML = `
            <div class="price-breakdown">
                <div class="price-item">
                    <span>Base Price (${vanType.charAt(0).toUpperCase() + vanType.slice(1)})</span>
                    <span>$${basePrice}</span>
                </div>
                <div class="price-item">
                    <span>Storage Type (${storageType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</span>
                    <span>×${multiplier}</span>
                </div>
                <div class="price-item">
                    <span>Subtotal</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                ${additionalCost > 0 ? `
                    <div class="price-item">
                        <span>Additional Options</span>
                        <span>+$${additionalCost}</span>
                    </div>
                ` : ''}
            </div>
        `;
        
        totalDisplay.innerHTML = `
            <div class="total-price">
                <span class="total-label">Total Price:</span>
                <span class="total-amount">$${total.toFixed(2)}</span>
            </div>
            <div class="price-note">
                <small>*Price includes installation guide and basic support. Professional installation available for additional fee.</small>
            </div>
        `;
        
        // Track calculation
        if (window.VanPartStorage) {
            window.VanPartStorage.trackEvent('Calculator', 'Calculate', `${vanType}-${storageType}`);
        }
    }
    
    // Add event listeners
    vanTypeSelect.addEventListener('change', calculatePrice);
    storageTypeSelect.addEventListener('change', calculatePrice);
    additionalOptions.forEach(option => {
        option.addEventListener('change', calculatePrice);
    });
    
    // Initial calculation
    calculatePrice();
}

// Storage space calculator
function initStorageCalculator() {
    const storageForm = document.getElementById('storage-calculator');
    if (!storageForm) return;
    
    const vanLengthInput = document.getElementById('van-length');
    const vanWidthInput = document.getElementById('van-width');
    const vanHeightInput = document.getElementById('van-height');
    const resultDisplay = document.getElementById('storage-result');
    
    function calculateStorage() {
        const length = parseFloat(vanLengthInput.value) || 0;
        const width = parseFloat(vanWidthInput.value) || 0;
        const height = parseFloat(vanHeightInput.value) || 0;
        
        if (length && width && height) {
            const totalVolume = length * width * height;
            const usableVolume = totalVolume * 0.8; // 80% usable space
            const drawerCapacity = Math.floor(usableVolume / 0.5); // 0.5 cubic feet per drawer
            
            resultDisplay.innerHTML = `
                <div class="storage-results">
                    <h4>Storage Analysis</h4>
                    <div class="storage-item">
                        <span>Total Van Volume:</span>
                        <span>${totalVolume.toFixed(1)} cubic feet</span>
                    </div>
                    <div class="storage-item">
                        <span>Usable Storage Space:</span>
                        <span>${usableVolume.toFixed(1)} cubic feet</span>
                    </div>
                    <div class="storage-item">
                        <span>Recommended Drawers:</span>
                        <span>${drawerCapacity} drawers</span>
                    </div>
                    <div class="storage-item">
                        <span>Estimated Small Parts Capacity:</span>
                        <span>${drawerCapacity * 50}+ items</span>
                    </div>
                </div>
            `;
        } else {
            resultDisplay.textContent = 'Please enter all van dimensions';
        }
    }
    
    // Add event listeners
    [vanLengthInput, vanWidthInput, vanHeightInput].forEach(input => {
        input.addEventListener('input', calculateStorage);
    });
}

// Tool organization calculator
function initToolCalculator() {
    const toolForm = document.getElementById('tool-calculator');
    if (!toolForm) return;
    
    const toolInputs = document.querySelectorAll('input[name="tool-count"]');
    const resultDisplay = document.getElementById('tool-result');
    
    const toolRequirements = {
        'wrenches': { space: 0.1, type: 'drawer' },
        'screwdrivers': { space: 0.05, type: 'drawer' },
        'pliers': { space: 0.08, type: 'drawer' },
        'hammers': { space: 0.3, type: 'hanger' },
        'drills': { space: 0.5, type: 'hanger' },
        'saws': { space: 0.8, type: 'hanger' },
        'levels': { space: 0.2, type: 'drawer' },
        'measuring-tapes': { space: 0.03, type: 'drawer' }
    };
    
    function calculateToolStorage() {
        let drawerSpace = 0;
        let hangerSpace = 0;
        let totalTools = 0;
        
        toolInputs.forEach(input => {
            const count = parseInt(input.value) || 0;
            const toolType = input.value;
            const requirements = toolRequirements[toolType];
            
            if (requirements) {
                const spaceNeeded = count * requirements.space;
                totalTools += count;
                
                if (requirements.type === 'drawer') {
                    drawerSpace += spaceNeeded;
                } else {
                    hangerSpace += spaceNeeded;
                }
            }
        });
        
        const drawerCount = Math.ceil(drawerSpace / 2); // 2 cubic feet per drawer
        const hangerCount = Math.ceil(hangerSpace / 4); // 4 cubic feet per hanger section
        
        resultDisplay.innerHTML = `
            <div class="tool-results">
                <h4>Tool Storage Requirements</h4>
                <div class="tool-item">
                    <span>Total Tools:</span>
                    <span>${totalTools}</span>
                </div>
                <div class="tool-item">
                    <span>Drawer Space Needed:</span>
                    <span>${drawerSpace.toFixed(1)} cubic feet</span>
                </div>
                <div class="tool-item">
                    <span>Hanger Space Needed:</span>
                    <span>${hangerSpace.toFixed(1)} cubic feet</span>
                </div>
                <div class="tool-item">
                    <span>Recommended Drawers:</span>
                    <span>${drawerCount}</span>
                </div>
                <div class="tool-item">
                    <span>Recommended Hanger Sections:</span>
                    <span>${hangerCount}</span>
                </div>
                <div class="tool-item">
                    <span>Estimated Setup Time:</span>
                    <span>${Math.ceil((drawerCount + hangerCount) * 0.5)} hours</span>
                </div>
            </div>
        `;
    }
    
    // Add event listeners
    toolInputs.forEach(input => {
        input.addEventListener('input', calculateToolStorage);
    });
}

// Create calculator widget
function createCalculatorWidget(type) {
    const widget = document.createElement('div');
    widget.className = 'calculator-widget';
    
    switch (type) {
        case 'price':
            widget.innerHTML = createPriceCalculatorHTML();
            break;
        case 'storage':
            widget.innerHTML = createStorageCalculatorHTML();
            break;
        case 'tools':
            widget.innerHTML = createToolCalculatorHTML();
            break;
    }
    
    return widget;
}

// Price calculator HTML
function createPriceCalculatorHTML() {
    return `
        <div class="calculator-header">
            <h3>Price Calculator</h3>
            <p>Get an instant quote for your van storage solution</p>
        </div>
        <form id="price-calculator">
            <div class="form-group">
                <select id="van-type" name="van-type" required>
                    <option value="">Select Van Type</option>
                    <option value="transit">Ford Transit</option>
                    <option value="sprinter">Mercedes Sprinter</option>
                    <option value="promaster">Ram ProMaster</option>
                    <option value="custom">Custom Van</option>
                </select>
            </div>
            <div class="form-group">
                <select id="storage-type" name="storage-type" required>
                    <option value="">Select Storage Type</option>
                    <option value="small-parts">Small Parts Storage</option>
                    <option value="tool-organization">Tool Organization</option>
                    <option value="workspace-optimization">Workspace Optimization</option>
                    <option value="custom-solution">Custom Solution</option>
                </select>
            </div>
            <div id="price-result" class="price-result"></div>
            <div id="total-price" class="total-price"></div>
        </form>
    `;
}

// Storage calculator HTML
function createStorageCalculatorHTML() {
    return `
        <div class="calculator-header">
            <h3>Storage Calculator</h3>
            <p>Calculate optimal storage capacity for your van</p>
        </div>
        <form id="storage-calculator">
            <div class="form-group">
                <input type="number" id="van-length" name="van-length" step="0.1" min="0">
            </div>
            <div class="form-group">
                <input type="number" id="van-width" name="van-width" step="0.1" min="0">
            </div>
            <div class="form-group">
                <input type="number" id="van-height" name="van-height" step="0.1" min="0">
            </div>
            <div id="storage-result" class="storage-result"></div>
        </form>
    `;
}

// Tool calculator HTML
function createToolCalculatorHTML() {
    return `
        <div class="calculator-header">
            <h3>Tool Storage Calculator</h3>
            <p>Determine storage needs for your tools</p>
        </div>
        <form id="tool-calculator">
            <div class="tool-inputs">
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="wrenches">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="screwdrivers">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="pliers">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="hammers">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="drills">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="saws">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="levels">
                </div>
                <div class="form-group">
                    <input type="number" name="tool-count" value="0" min="0" data-tool="measuring-tapes">
                </div>
            </div>
            <div id="tool-result" class="tool-result"></div>
        </form>
    `;
}

// Export functions
window.Calculator = {
    createCalculatorWidget,
    initPriceCalculator,
    initStorageCalculator,
    initToolCalculator
};
