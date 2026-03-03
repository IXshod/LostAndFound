// POS System JavaScript

class POSSystem {
    constructor() {
        this.cart = [];
        this.currentCategory = 'All';
        this.products = [];
        this.init();
    }

    init() {
        this.loadProducts();
        this.setupEventListeners();
        this.updateCartDisplay();
        this.updateDateTime();
    }

    setupEventListeners() {
        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setCategory(e.target.textContent);
            });
        });

        // Search
        const searchInput = document.querySelector('.search-bar input');
        searchInput.addEventListener('input', (e) => {
            this.filterProducts(e.target.value);
        });

        // Clear cart
        document.querySelector('.clear-cart-btn').addEventListener('click', () => {
            this.clearCart();
        });

        // Payment methods
        document.querySelectorAll('.payment-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectPaymentMethod(btn);
            });
        });

        // Checkout
        document.querySelector('.checkout-btn').addEventListener('click', () => {
            this.checkout();
        });

        // Quick actions
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(btn.textContent.trim());
            });
        });
    }

    loadProducts() {
        // Sample products data
        this.products = [
            { id: 1, name: 'Coca Cola 330ml', price: 2.50, category: 'Beverages', image: 'https://via.placeholder.com/100x100?text=Coca+Cola' },
            { id: 2, name: 'French Bread', price: 1.20, category: 'Food', image: 'https://via.placeholder.com/100x100?text=Bread' },
            { id: 3, name: 'Milk 1L', price: 3.80, category: 'Food', image: 'https://via.placeholder.com/100x100?text=Milk' },
            { id: 4, name: 'Cheese 200g', price: 5.90, category: 'Food', image: 'https://via.placeholder.com/100x100?text=Cheese' },
            { id: 5, name: 'Apples 1kg', price: 4.50, category: 'Food', image: 'https://via.placeholder.com/100x100?text=Apples' },
            { id: 6, name: 'Rice 1kg', price: 2.90, category: 'Food', image: 'https://via.placeholder.com/100x100?text=Rice' },
            { id: 7, name: 'Orange Juice 1L', price: 4.20, category: 'Beverages', image: 'https://via.placeholder.com/100x100?text=Juice' },
            { id: 8, name: 'Chicken Breast 500g', price: 12.50, category: 'Food', image: 'https://via.placeholder.com/100x100?text=Chicken' },
            { id: 9, name: 'Toilet Paper 4pk', price: 6.90, category: 'Household', image: 'https://via.placeholder.com/100x100?text=TP' },
            { id: 10, name: 'Dish Soap', price: 3.20, category: 'Household', image: 'https://via.placeholder.com/100x100?text=Soap' },
            { id: 11, name: 'AA Batteries 4pk', price: 8.50, category: 'Electronics', image: 'https://via.placeholder.com/100x100?text=Batteries' },
            { id: 12, name: 'USB Cable', price: 7.90, category: 'Electronics', image: 'https://via.placeholder.com/100x100?text=USB' }
        ];

        this.renderProducts();
    }

    renderProducts(products = this.products) {
        const grid = document.querySelector('.products-grid');
        grid.innerHTML = '';

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-price">${product.price.toFixed(2)} DT</p>
                </div>
                <button class="add-btn" data-id="${product.id}">+</button>
            `;

            card.querySelector('.add-btn').addEventListener('click', () => {
                this.addToCart(product);
            });

            grid.appendChild(card);
        });
    }

    setCategory(category) {
        this.currentCategory = category;

        // Update active category button
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        this.filterProducts();
    }

    filterProducts(searchTerm = '') {
        let filtered = this.products;

        // Filter by category
        if (this.currentCategory !== 'All') {
            filtered = filtered.filter(p => p.category === this.currentCategory);
        }

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        this.renderProducts(filtered);
    }

    addToCart(product) {
        const existing = this.cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
            existing.total = existing.quantity * existing.price;
        } else {
            this.cart.push({
                ...product,
                quantity: 1,
                total: product.price
            });
        }

        this.updateCartDisplay();
        this.showNotification(`${product.name} added to cart`);
    }

    updateCartDisplay() {
        const cartItems = document.querySelector('.cart-items');
        cartItems.innerHTML = '';

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #64748b; padding: 2rem;">Cart is empty</p>';
            this.updateSummary();
            return;
        }

        this.cart.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price.toFixed(2)} DT each</p>
                </div>
                <div class="item-controls">
                    <button class="qty-btn" data-action="decrease" data-index="${index}">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-index="${index}">+</button>
                </div>
                <div class="item-total">${item.total.toFixed(2)} DT</div>
                <button class="remove-btn" data-index="${index}">×</button>
            `;

            // Quantity controls
            itemDiv.querySelectorAll('.qty-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const action = e.target.dataset.action;
                    const index = parseInt(e.target.dataset.index);
                    this.updateQuantity(index, action);
                });
            });

            // Remove item
            itemDiv.querySelector('.remove-btn').addEventListener('click', (e) => {
                this.removeFromCart(parseInt(e.target.dataset.index));
            });

            cartItems.appendChild(itemDiv);
        });

        this.updateSummary();
    }

    updateQuantity(index, action) {
        if (action === 'increase') {
            this.cart[index].quantity += 1;
        } else if (action === 'decrease') {
            this.cart[index].quantity -= 1;
            if (this.cart[index].quantity <= 0) {
                this.cart.splice(index, 1);
            }
        }

        if (this.cart[index]) {
            this.cart[index].total = this.cart[index].quantity * this.cart[index].price;
        }

        this.updateCartDisplay();
    }

    removeFromCart(index) {
        this.cart.splice(index, 1);
        this.updateCartDisplay();
    }

    clearCart() {
        if (this.cart.length > 0 && confirm('Are you sure you want to clear the cart?')) {
            this.cart = [];
            this.updateCartDisplay();
        }
    }

    updateSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + item.total, 0);
        const tax = subtotal * 0.19; // 19% VAT
        const total = subtotal + tax;

        document.querySelector('.summary-row:nth-child(1) span:last-child').textContent = `${subtotal.toFixed(2)} DT`;
        document.querySelector('.summary-row:nth-child(2) span:last-child').textContent = `${tax.toFixed(2)} DT`;
        document.querySelector('.summary-row.total span:last-child').textContent = `${total.toFixed(2)} DT`;
    }

    selectPaymentMethod(button) {
        document.querySelectorAll('.payment-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Cart is empty', 'error');
            return;
        }

        const paymentMethod = document.querySelector('.payment-btn.active').textContent.trim().toLowerCase();
        const total = this.cart.reduce((sum, item) => sum + item.total, 0) * 1.19;

        // Simulate checkout process
        this.showNotification('Processing payment...', 'info');

        setTimeout(() => {
            this.showNotification(`Payment successful! Total: ${total.toFixed(2)} DT`, 'success');
            this.printReceipt();
            this.cart = [];
            this.updateCartDisplay();
        }, 2000);
    }

    printReceipt() {
        const receipt = {
            store: 'Tunisia Store',
            date: new Date().toLocaleString(),
            items: this.cart,
            total: this.cart.reduce((sum, item) => sum + item.total, 0),
            tax: this.cart.reduce((sum, item) => sum + item.total, 0) * 0.19
        };

        console.log('Receipt:', receipt);
        // In a real app, this would send to a receipt printer
    }

    handleQuickAction(action) {
        switch(action) {
            case 'Receipt':
                this.printReceipt();
                break;
            case 'Hold':
                this.holdOrder();
                break;
            case 'Return':
                this.returnItem();
                break;
        }
    }

    holdOrder() {
        if (this.cart.length === 0) {
            this.showNotification('No items to hold', 'error');
            return;
        }

        // Store cart in localStorage
        localStorage.setItem('heldOrder', JSON.stringify(this.cart));
        this.cart = [];
        this.updateCartDisplay();
        this.showNotification('Order held successfully');
    }

    returnItem() {
        // This would open a return interface
        this.showNotification('Return functionality coming soon');
    }

    updateDateTime() {
        const now = new Date();
        const dateStr = now.toLocaleDateString();
        document.querySelector('.date').textContent = dateStr;

        // Update every minute
        setInterval(() => {
            const now = new Date();
            const dateStr = now.toLocaleDateString();
            document.querySelector('.date').textContent = dateStr;
        }, 60000);
    }

    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            animation: 'slideIn 0.3s ease-out'
        });

        // Set color based on type
        if (type === 'success') {
            notification.style.backgroundColor = '#16a34a';
        } else if (type === 'error') {
            notification.style.backgroundColor = '#dc2626';
        } else if (type === 'info') {
            notification.style.backgroundColor = '#2563eb';
        }

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize POS system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new POSSystem();
});
