// Product management functions
class ProductManager {
    constructor() {
        this.products = [];
        this.currentEditId = null;
    }

    // Load all products
    async loadProducts() {
        try {
            showLoading();
            console.log('Loading products...');
            this.products = await productAPI.getAll();
            console.log('Products loaded:', this.products);
            hideLoading();
            this.renderProducts();
        } catch (error) {
            console.error('Failed to load products:', error);
            hideLoading();
            showToast(error.message || 'Failed to load products', 'error');
        }
    }

    // Render products in the grid
    renderProducts() {
        const userRole = authManager.currentUser?.role || 'employee';
        const gridId = userRole === 'accountant' ? 'accountantProductsGrid' : 'employeeProductsGrid';
        const grid = document.getElementById(gridId);
        
        if (!grid) {
            console.error(`Grid with ID ${gridId} not found`);
            return;
        }
        
        if (!this.products || this.products.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <h3>No Products Found</h3>
                    <p>Start by adding your first product to the inventory.</p>
                    ${typeof authManager !== 'undefined' && authManager.isAccountant() ? '<button onclick="showAddProductModal()" class="btn btn-primary"><i class="fas fa-plus"></i> Add First Product</button>' : ''}
                </div>
            `;
            this.updateStatistics([]);
            return;
        }

        grid.innerHTML = this.products.map(product => `
            <div class="product-card">
                <div class="product-header">
                    <div>
                        <div class="product-name">${this.escapeHtml(product.name)}</div>
                        <div class="product-id">ID: ${product.id}</div>
                    </div>
                </div>
                <div class="product-details">
                    <div class="product-detail">
                        <span class="detail-label">Price:</span>
                        <span class="detail-value price">$${product.price.toFixed(2)}</span>
                    </div>
                    <div class="product-detail">
                        <span class="detail-label">Quantity:</span>
                        <span class="detail-value quantity">${product.quantity}</span>
                    </div>
                    ${userRole === 'accountant' ? `
                    <div class="product-detail">
                        <span class="detail-label">Total Value:</span>
                        <span class="detail-value">$${(product.price * product.quantity).toFixed(2)}</span>
                    </div>
                    ` : ''}
                </div>
                <div class="product-actions">
                    ${typeof authManager !== 'undefined' && authManager.isAccountant() ? `
                        <button onclick="editProduct(${product.id})" class="btn btn-secondary">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button onclick="deleteProduct(${product.id})" class="btn btn-danger">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    ` : ''}
                    <button onclick="viewProduct(${product.id})" class="btn btn-success">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        `).join('');
        
        // Update statistics
        this.updateStatistics(this.products);
    }
    
    // Update dashboard statistics
    updateStatistics(products) {
        const totalProducts = products.length;
        const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);
        const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
        const avgPrice = totalProducts > 0 ? products.reduce((sum, p) => sum + p.price, 0) / totalProducts : 0;
        const lowStockItems = products.filter(p => p.quantity < 10).length;
        const inStockItems = products.filter(p => p.quantity > 0).length;
        
        // Update employee dashboard stats
        const totalProductsEl = document.getElementById('totalProducts');
        const inStockEl = document.getElementById('inStock');
        const lowStockEl = document.getElementById('lowStock');
        
        if (totalProductsEl) totalProductsEl.textContent = totalProducts;
        if (inStockEl) inStockEl.textContent = inStockItems;
        if (lowStockEl) lowStockEl.textContent = lowStockItems;
        
        // Update accountant dashboard stats
        const totalValueEl = document.getElementById('totalValue');
        const totalProductsAccEl = document.getElementById('totalProductsAcc');
        const totalQuantityEl = document.getElementById('totalQuantity');
        const avgPriceEl = document.getElementById('avgPrice');
        
        if (totalValueEl) totalValueEl.textContent = `$${totalValue.toFixed(2)}`;
        if (totalProductsAccEl) totalProductsAccEl.textContent = totalProducts;
        if (totalQuantityEl) totalQuantityEl.textContent = totalQuantity;
        if (avgPriceEl) avgPriceEl.textContent = `$${avgPrice.toFixed(2)}`;
    }

    // Add new product
    async addProduct(productData) {
        try {
            showLoading();
            const newProduct = await productAPI.create(productData);
            hideLoading();
            showToast('Product added successfully!', 'success');
            closeModal();
            this.loadProducts();
        } catch (error) {
            hideLoading();
            showToast(error.message || 'Failed to add product', 'error');
        }
    }

    // Update product
    async updateProduct(id, productData) {
        try {
            showLoading();
            const updatedProduct = await productAPI.update(id, productData);
            hideLoading();
            showToast('Product updated successfully!', 'success');
            closeModal();
            
            // Load all products after update
            await productAPI.getAllAfterUpdate(id);
            this.loadProducts();
        } catch (error) {
            hideLoading();
            showToast(error.message || 'Failed to update product', 'error');
        }
    }

    // Delete product
    async deleteProduct(id) {
        if (!confirm('Are you sure you want to delete this product?')) {
            return;
        }

        try {
            showLoading();
            await productAPI.delete(id);
            hideLoading();
            showToast('Product deleted successfully!', 'success');
            this.loadProducts();
        } catch (error) {
            hideLoading();
            showToast(error.message || 'Failed to delete product', 'error');
        }
    }

    // Get product by ID
    getProductById(id) {
        return this.products.find(p => p.id === id);
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Create global product manager instance
const productManager = new ProductManager();

// Form event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Product form
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('productName').value;
            const price = parseFloat(document.getElementById('productPrice').value);
            const quantity = parseInt(document.getElementById('productQuantity').value);
            const id = document.getElementById('productId').value;
            
            if (!name || isNaN(price) || isNaN(quantity)) {
                showToast('Please fill in all fields correctly', 'error');
                return;
            }
            
            const productData = { name, price, quantity };
            
            if (id) {
                // Update existing product
                productManager.updateProduct(parseInt(id), productData);
            } else {
                // Add new product
                productManager.addProduct(productData);
            }
        });
    }
});

// Global functions for product operations
async function loadProducts() {
    await productManager.loadProducts();
}

async function refreshProducts() {
    console.log('Refreshing products...');
    await productManager.loadProducts();
    showToast('Products refreshed!', 'info');
}

function showAddProductModal() {
    document.getElementById('modalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('productModal').style.display = 'flex';
}

function editProduct(id) {
    const product = productManager.getProductById(id);
    if (!product) return;
    
    document.getElementById('modalTitle').textContent = 'Edit Product';
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productQuantity').value = product.quantity;
    document.getElementById('productId').value = product.id;
    document.getElementById('productModal').style.display = 'flex';
}

async function deleteProduct(id) {
    await productManager.deleteProduct(id);
}

async function viewProduct(id) {
    try {
        showLoading();
        const product = await productAPI.getById(id);
        hideLoading();
        
        // Show product details in a simple alert (could be enhanced with a modal)
        alert(`Product Details:\n\nName: ${product.name}\nPrice: $${product.price.toFixed(2)}\nQuantity: ${product.quantity}\nID: ${product.id}`);
    } catch (error) {
        hideLoading();
        showToast(error.message || 'Failed to load product details', 'error');
    }
}

function refreshProducts() {
    loadProducts();
    showToast('Products refreshed!', 'info');
}

// Additional functions for accountant dashboard
function exportData() {
    // Placeholder for export functionality
    showToast('Export feature coming soon!', 'info');
}

function generateReport() {
    // Placeholder for report generation
    showToast('Report generation feature coming soon!', 'info');
}
