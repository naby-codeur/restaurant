// Menu Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initMenuFilters();
    initMenuSearch();
    initMenuAnimations();
    initMenuModals();
});

// Menu Filter Functionality
function initMenuFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCategories = document.querySelectorAll('.menu-category');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter menu items
            filterMenuItems(filter, menuCategories, menuItems);
        });
    });
}

function filterMenuItems(filter, categories, items) {
    // Add loading state
    items.forEach(item => {
        item.classList.add('loading');
    });

    setTimeout(() => {
        if (filter === 'all') {
            // Show all categories and items
            categories.forEach(category => {
                category.classList.remove('hidden');
                category.style.display = 'block';
            });
            
            items.forEach(item => {
                item.classList.remove('hidden');
                item.style.display = 'block';
            });
        } else {
            // Hide all categories first
            categories.forEach(category => {
                category.classList.add('hidden');
                category.style.display = 'none';
            });
            
            // Hide all items
            items.forEach(item => {
                item.classList.add('hidden');
                item.style.display = 'none';
            });
            
            // Show filtered category
            const targetCategory = document.querySelector(`[data-category="${filter}"]`);
            if (targetCategory) {
                targetCategory.classList.remove('hidden');
                targetCategory.style.display = 'block';
                
                // Show items in that category
                const categoryItems = targetCategory.querySelectorAll('.menu-item');
                categoryItems.forEach(item => {
                    item.classList.remove('hidden');
                    item.style.display = 'block';
                });
            }
        }
        
        // Remove loading state
        items.forEach(item => {
            item.classList.remove('loading');
        });
        
        // Re-initialize animations
        initMenuAnimations();
    }, 300);
}

// Menu Search Functionality
function initMenuSearch() {
    const searchInput = document.querySelector('.menu-search input');
    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const menuItems = document.querySelectorAll('.menu-item');
        
        menuItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                item.classList.remove('hidden');
            } else {
                item.style.display = 'none';
                item.classList.add('hidden');
            }
        });
        
        // Show/hide categories based on visible items
        const categories = document.querySelectorAll('.menu-category');
        categories.forEach(category => {
            const visibleItems = category.querySelectorAll('.menu-item:not(.hidden)');
            if (visibleItems.length > 0) {
                category.style.display = 'block';
                category.classList.remove('hidden');
            } else {
                category.style.display = 'none';
                category.classList.add('hidden');
            }
        });
    });
}

// Menu Animations
function initMenuAnimations() {
    const menuItems = document.querySelectorAll('.menu-item:not(.hidden)');
    
    // Reset animations
    menuItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
    });
    
    // Animate items with stagger
    menuItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Menu Item Modal/Details
function initMenuModals() {
    const detailButtons = document.querySelectorAll('.menu-overlay .btn');
    
    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const menuItem = this.closest('.menu-item');
            showMenuItemDetails(menuItem);
        });
    });
}

function showMenuItemDetails(menuItem) {
    const title = menuItem.querySelector('h3').textContent;
    const description = menuItem.querySelector('p').textContent;
    const price = menuItem.querySelector('.menu-price').textContent;
    const image = menuItem.querySelector('img').src;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'menu-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-image">
                    <img src="${image}" alt="${title}">
                </div>
                <div class="modal-info">
                    <h3>${title}</h3>
                    <p>${description}</p>
                    <div class="modal-price">${price}</div>
                    <div class="modal-actions">
                        <button class="btn btn-primary">Ajouter au panier</button>
                        <button class="btn btn-secondary">Partager</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeModal();
        }
    });
    
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // ESC key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Add to Cart Functionality
function addToCart(menuItem) {
    const title = menuItem.querySelector('h3').textContent;
    const price = menuItem.querySelector('.menu-price').textContent;
    
    // Create cart item
    const cartItem = {
        title: title,
        price: price,
        quantity: 1,
        timestamp: Date.now()
    };
    
    // Get existing cart or create new one
    let cart = JSON.parse(localStorage.getItem('restaurant_cart')) || [];
    
    // Check if item already exists
    const existingItem = cart.find(item => item.title === title);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }
    
    // Save to localStorage
    localStorage.setItem('restaurant_cart', JSON.stringify(cart));
    
    // Show notification
    showCartNotification(title);
    
    // Update cart counter if exists
    updateCartCounter();
}

function showCartNotification(itemName) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${itemName} ajouté au panier</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('restaurant_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    let counter = document.querySelector('.cart-counter');
    if (!counter) {
        counter = document.createElement('span');
        counter.className = 'cart-counter';
        document.querySelector('.nav-menu').appendChild(counter);
    }
    
    counter.textContent = totalItems;
    counter.style.display = totalItems > 0 ? 'block' : 'none';
}

// Menu Item Rating System
function initMenuRating() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const rating = Math.floor(Math.random() * 5) + 1; // Random rating for demo
        const ratingElement = createRatingElement(rating);
        
        const menuInfo = item.querySelector('.menu-info');
        menuInfo.appendChild(ratingElement);
    });
}

function createRatingElement(rating) {
    const ratingDiv = document.createElement('div');
    ratingDiv.className = 'menu-rating';
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = i <= rating ? 'fas fa-star' : 'far fa-star';
        ratingDiv.appendChild(star);
    }
    
    return ratingDiv;
}

// Menu Item Favorites
function initMenuFavorites() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const favoriteBtn = document.createElement('button');
        favoriteBtn.className = 'favorite-btn';
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';
        
        const menuImage = item.querySelector('.menu-image');
        menuImage.appendChild(favoriteBtn);
        
        favoriteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(item, this);
        });
    });
}

function toggleFavorite(menuItem, button) {
    const title = menuItem.querySelector('h3').textContent;
    let favorites = JSON.parse(localStorage.getItem('menu_favorites')) || [];
    
    const isFavorite = favorites.includes(title);
    
    if (isFavorite) {
        favorites = favorites.filter(item => item !== title);
        button.innerHTML = '<i class="far fa-heart"></i>';
        button.classList.remove('active');
    } else {
        favorites.push(title);
        button.innerHTML = '<i class="fas fa-heart"></i>';
        button.classList.add('active');
    }
    
    localStorage.setItem('menu_favorites', JSON.stringify(favorites));
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    initMenuRating();
    initMenuFavorites();
    updateCartCounter();
});

// Add CSS for modal and additional features
const additionalStyles = `
    .menu-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }
    
    .menu-modal.show {
        opacity: 1;
        visibility: visible;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }
    
    .modal-content {
        background: var(--white);
        border-radius: 20px;
        max-width: 600px;
        width: 100%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    }
    
    .menu-modal.show .modal-content {
        transform: scale(1);
    }
    
    .modal-close {
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: var(--gray);
        z-index: 1;
    }
    
    .modal-image {
        height: 300px;
        overflow: hidden;
    }
    
    .modal-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    .modal-info {
        padding: 2rem;
    }
    
    .modal-info h3 {
        color: var(--dark-color);
        margin-bottom: 1rem;
    }
    
    .modal-info p {
        color: var(--gray);
        margin-bottom: 1.5rem;
        line-height: 1.6;
    }
    
    .modal-price {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--primary-color);
        margin-bottom: 2rem;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
    }
    
    .cart-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--white);
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        padding: 1rem;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border-left: 4px solid #4CAF50;
    }
    
    .cart-notification.show {
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        color: #4CAF50;
    }
    
    .cart-counter {
        position: absolute;
        top: -5px;
        right: -5px;
        background: var(--accent-color);
        color: var(--white);
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    .menu-rating {
        display: flex;
        gap: 2px;
        margin-top: 0.5rem;
        justify-content: center;
    }
    
    .menu-rating i {
        color: var(--primary-color);
        font-size: 0.9rem;
    }
    
    .favorite-btn {
        position: absolute;
        top: 15px;
        right: 15px;
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: var(--transition);
        opacity: 0;
    }
    
    .menu-item:hover .favorite-btn {
        opacity: 1;
    }
    
    .favorite-btn:hover {
        background: var(--white);
        transform: scale(1.1);
    }
    
    .favorite-btn.active i {
        color: #e74c3c;
    }
    
    @media (max-width: 768px) {
        .modal-content {
            margin: 20px;
            max-height: 90vh;
        }
        
        .modal-image {
            height: 200px;
        }
        
        .modal-info {
            padding: 1.5rem;
        }
        
        .modal-actions {
            flex-direction: column;
        }
    }
`;

// Inject additional styles
const additionalStyleSheet = document.createElement('style');
additionalStyleSheet.textContent = additionalStyles;
document.head.appendChild(additionalStyleSheet);

