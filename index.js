// Application data
const appData = {
    cart: [],
    orders: [
        {
            id: 'ORD-001',
            date: '2023-10-15',
            items: [
                { name: 'Jollof Rice', quantity: 2, price: 1500 },
                { name: 'Fried Plantain', quantity: 1, price: 800 }
            ],
            total: 3800,
            status: 'delivered'
        },
        {
            id: 'ORD-002',
            date: '2023-10-18',
            items: [
                { name: 'Fried Rice', quantity: 1, price: 1800 },
                { name: 'Chicken', quantity: 2, price: 1200 }
            ],
            total: 4200,
            status: 'processing'
        }
    ],
    favorites: [],
    shoppingList: [
        { item: 'Rice', quantity: '2kg', checked: false },
        { item: 'Tomatoes', quantity: '1kg', checked: false },
        { item: 'Onions', quantity: '500g', checked: true },
        { item: 'Chicken', quantity: '1 whole', checked: false },
        { item: 'Plantains', quantity: '4 pieces', checked: false }
    ]
};

// Food menu items with authentic Nigerian food pictures
const foodMenu = [
    {
        id: 1,
        name: 'Jollof Rice',
        description: 'Aromatic Nigerian jollof rice cooked with tomatoes, peppers, and spices',
        price: 1500,
        image: 'https://t4.ftcdn.net/jpg/12/92/81/49/360_F_1292814964_cINtJDBFzTcfhlSAKtprK3erb0ltmRSM.jpg',
        category: 'rice',
        popular: true
    },
    {
        id: 2,
        name: 'Fried Rice',
        description: 'Nigerian-style fried rice with vegetables, liver, and shrimp',
        price: 1800,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWFofyoX4PTMn-is_oYuPPdCGg0_sjfpBEUw&s',
        category: 'rice',
        popular: true
    },
    {
        id: 3,
        name: 'Masa',
        description: 'Northern Nigerian rice cakes served with soup or sauce',
        price: 1200,
        image: 'https://image.api.sportal365.com/process/smp-images-production/pulse.ng/26072024/4a6a84cf-5142-478d-9227-6d7f4e6761b8?operations=autocrop(700:467)',
        category: 'swallow',
        popular: false
    },
    {
        id: 4,
        name: 'Suya',
        description: 'Spicy skewered meat with peanut spice mix',
        price: 2500,
        image: 'https://www.dashofjazz.com/wp-content/uploads/2025/06/Dash-of-Jazz-Oven-Baked-Suya-6-500x500.jpg',
        category: 'protein',
        popular: true
    },
    {
        id: 5,
        name: 'Pounded Yam & Egusi Soup',
        description: 'Smooth pounded yam with melon seed soup',
        price: 2200,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRygOlQb1RSuDbNEpAGykCEj3BBvI37psLv0g&s',
        category: 'swallow',
        popular: false
    },
    {
        id: 6,
        name: 'Pepper Soup',
        description: 'Spicy broth with fish or meat',
        price: 1800,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8mSdLmWmudrTf8pU8UdShtGnfCSEiH_xgpg&s',
        category: 'soup',
        popular: true
    },
    {
        id: 7,
        name: 'Amala & Ewedu',
        description: 'Yam flour swallow with jute leaf soup',
        price: 1200,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWXkhXJIKMh9qonWaBESc_bS-itvXHJMH7PA&s',
        category: 'swallow',
        popular: false
    },
    {
        id: 8,
        name: 'Akara & Pap',
        description: 'Bean cakes with corn pudding',
        price: 800,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU5O9-X4JsDordsa7m_3YZlcS5o6dHdad8iw&s',
        category: 'breakfast',
        popular: true
    },
    {
        id: 9,
        name: 'Ofada Rice',
        description: 'Local rice with spicy ayamase sauce',
        price: 2000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsRCR8uZkpDTue9mdbbNCQXvoXwMxCiZNNSg&s',
        category: 'rice',
        popular: true
    },
    {
        id: 10,
        name: 'Moi Moi',
        description: 'Steamed bean pudding',
        price: 700,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsQmmswWaJADk1D_-6oYnMmEkzd1kZpfVJ-A&s',
        category: 'protein',
        popular: false
    }
];

// Recipes data with authentic Nigerian images
const recipes = [
    {
        id: 101,
        name: 'Nigerian Jollof Rice',
        description: 'The famous party rice that everyone loves',
        image: 'https://t4.ftcdn.net/jpg/12/92/81/49/360_F_1292814964_cINtJDBFzTcfhlSAKtprK3erb0ltmRSM.jpg',
        cuisine: 'nigerian',
        mealType: 'lunch',
        cookingTime: 60,
        ingredients: ['Rice', 'Tomatoes', 'Peppers', 'Onions', 'Spices', 'Chicken stock'],
        favorite: true
    },
    {
        id: 102,
        name: 'Fried Rice Nigerian Style',
        description: 'Colorful fried rice with assorted meats and vegetables',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWFofyoX4PTMn-is_oYuPPdCGg0_sjfpBEUw&s',
        cuisine: 'nigerian',
        mealType: 'lunch',
        cookingTime: 45,
        ingredients: ['Rice', 'Carrots', 'Green beans', 'Liver', 'Shrimp', 'Seasoning'],
        favorite: false
    },
    {
        id: 103,
        name: 'Masa (Rice Cakes)',
        description: 'Soft and fluffy rice cakes from Northern Nigeria',
        image: 'https://image.api.sportal365.com/process/smp-images-production/pulse.ng/26072024/4a6a84cf-5142-478d-9227-6d7f4e6761b8?operations=autocrop(700:467)',
        cuisine: 'nigerian',
        mealType: 'breakfast',
        cookingTime: 90,
        ingredients: ['Rice', 'Yeast', 'Sugar', 'Salt', 'Onions'],
        favorite: true
    },
    {
        id: 104,
        name: 'Egusi Soup',
        description: 'Rich and nutritious melon seed soup',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRygOlQb1RSuDbNEpAGykCEj3BBvI37psLv0g&s',
        cuisine: 'nigerian',
        mealType: 'dinner',
        cookingTime: 75,
        ingredients: ['Melon seeds', 'Leafy vegetables', 'Palm oil', 'Meat', 'Fish', 'Seasoning'],
        favorite: false
    },
    {
        id: 105,
        name: 'Suya (Spiced Beef)',
        description: 'Grilled spicy meat skewers',
        image: 'https://www.dashofjazz.com/wp-content/uploads/2025/06/Dash-of-Jazz-Oven-Baked-Suya-6-500x500.jpg',
        cuisine: 'nigerian',
        mealType: 'snack',
        cookingTime: 40,
        ingredients: ['Beef', 'Peanut powder', 'Ginger', 'Garlic', 'Pepper', 'Spices'],
        favorite: true
    },
    {
        id: 106,
        name: 'Ofada Rice',
        description: 'Local rice with spicy ayamase sauce',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsRCR8uZkpDTue9mdbbNCQXvoXwMxCiZNNSg&s',
        cuisine: 'nigerian',
        price: 2000,
        mealType: 'rice',
        cookingTime: 60,
        ingredients: ['rice with spicy ayamase sauce'],
        favorite: false
    }
];

// Nutrition data
const nutritionData = [
    { food: 'Jollof Rice', calories: 350, protein: '8g', carbs: '65g', fat: '10g' },
    { food: 'Fried Rice', calories: 380, protein: '12g', carbs: '60g', fat: '12g' },
    { food: 'Masa', calories: 280, protein: '5g', carbs: '55g', fat: '5g' },
    { food: 'Suya', calories: 320, protein: '25g', carbs: '5g', fat: '22g' },
    { food: 'Pounded Yam', calories: 250, protein: '2g', carbs: '60g', fat: '1g' },
    { food: 'Egusi Soup', calories: 280, protein: '15g', carbs: '8g', fat: '22g' }
];

// DOM elements
const navLinks = document.querySelectorAll('.nav-links a, .sidebar-menu a');
const sections = document.querySelectorAll('.section');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileToggle = document.getElementById('mobileToggle');
const navLinksContainer = document.getElementById('navLinks');
const foodMenuContainer = document.getElementById('food-menu');
const recipesContainer = document.getElementById('recipes-container');
const recipeSearch = document.getElementById('recipeSearch');
const searchRecipesBtn = document.getElementById('searchRecipes');
const mealTypeFilter = document.getElementById('mealType');
const cuisineFilter = document.getElementById('cuisine');
const cookingTimeFilter = document.getElementById('cookingTime');
const shoppingListItems = document.getElementById('shopping-list-items');
const printShoppingListBtn = document.getElementById('printShoppingList');
const nutritionInfoContainer = document.getElementById('nutrition-info');
const ordersListContainer = document.getElementById('orders-list');
const popularRecipesContainer = document.getElementById('popular-recipes');
const recentOrdersContainer = document.getElementById('recent-orders');
const homeFoodGrid = document.querySelector('#home-section .food-grid');

// Initialize the application
function initApp() {
    // Load food menu
    renderFoodMenu();
    
    // Load featured items on home page
    renderFeaturedItems();
    
    // Load popular recipes on home page
    renderPopularRecipes();
    
    // Load recent orders on home page
    renderRecentOrders();
    
    // Load recipes
    renderRecipes(recipes);
    
    // Load orders
    renderOrders();
    
    // Load shopping list
    renderShoppingList();
    
    // Load nutrition info
    renderNutritionInfo();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update cart count
    updateCartCount();
}

// Render food menu
function renderFoodMenu() {
    foodMenuContainer.innerHTML = '';
    
    foodMenu.forEach(item => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        foodCard.innerHTML = `
            <div class="food-image" style="background-image: url('${item.image}')">
                ${item.popular ? '<span class="food-tag">Popular</span>' : ''}
            </div>
            <div class="food-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="food-price">
                    <span class="price">₦${item.price.toLocaleString()}</span>
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        foodMenuContainer.appendChild(foodCard);
    });
    
    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const foodId = parseInt(this.getAttribute('data-id'));
            addToCart(foodId);
        });
    });
}

// Render featured items on home page
function renderFeaturedItems() {
    if (!homeFoodGrid) return;
    
    homeFoodGrid.innerHTML = '';
    
    // Get more authentic Nigerian items
    const featuredItems = [
        foodMenu.find(item => item.name === 'Jollof Rice'),
        foodMenu.find(item => item.name === 'Suya'),
        foodMenu.find(item => item.name === 'Amala & Ewedu'),
        foodMenu.find(item => item.name === 'Ofada Rice')
    ].filter(item => item !== undefined);
    
    featuredItems.forEach(item => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        foodCard.innerHTML = `
            <div class="food-image" style="background-image: url('${item.image}')">
                <span class="food-tag">Nigerian Delicacy</span>
            </div>
            <div class="food-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="food-price">
                    <span class="price">₦${item.price.toLocaleString()}</span>
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        homeFoodGrid.appendChild(foodCard);
    });
    
    // Re-add event listeners
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const foodId = parseInt(this.getAttribute('data-id'));
            addToCart(foodId);
        });
    });
}

// Render popular recipes on home page
function renderPopularRecipes() {
    if (!popularRecipesContainer) return;
    
    popularRecipesContainer.innerHTML = '';
    
    // Get favorite recipes
    const popularRecipes = recipes.filter(recipe => recipe.favorite).slice(0, 5);
    
    popularRecipes.forEach(recipe => {
        const recipeItem = document.createElement('li');
        recipeItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px dashed #eee;">
                <div>
                    <strong>${recipe.name}</strong>
                    <div style="font-size: 0.8rem; color: #666;">${recipe.cuisine} • ${recipe.cookingTime} mins</div>
                </div>
                <button class="btn btn-secondary" style="padding: 5px 10px; font-size: 0.8rem;" data-recipe-id="${recipe.id}">
                    <i class="fas fa-heart"></i> Save
                </button>
            </div>
        `;
        
        popularRecipesContainer.appendChild(recipeItem);
    });
}

// Render recent orders on home page
function renderRecentOrders() {
    if (!recentOrdersContainer) return;
    
    recentOrdersContainer.innerHTML = '';
    
    // Get recent orders
    const recentOrders = appData.orders.slice(0, 3);
    
    recentOrders.forEach(order => {
        const orderItem = document.createElement('li');
        orderItem.innerHTML = `
            <div style="padding: 10px 0; border-bottom: 1px dashed #eee;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <strong>${order.id}</strong>
                    <span class="status-${order.status}" style="padding: 3px 8px; border-radius: 10px; font-size: 0.7rem; background-color: ${getStatusColor(order.status)}; color: white;">
                        ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                </div>
                <div style="font-size: 0.9rem;">₦${order.total.toLocaleString()} • ${order.date}</div>
            </div>
        `;
        
        recentOrdersContainer.appendChild(orderItem);
    });
}

function getStatusColor(status) {
    switch(status) {
        case 'pending': return '#FF9F1C';
        case 'processing': return '#2A9D8F';
        case 'ready': return '#38B000';
        case 'delivered': return '#264653';
        default: return '#666';
    }
}

// Render recipes
function renderRecipes(recipesToRender) {
    recipesContainer.innerHTML = '';
    
    recipesToRender.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        recipeCard.innerHTML = `
            <div class="recipe-image" style="background-image: url('${recipe.image}')"></div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                <p>${recipe.description}</p>
                <div class="recipe-meta">
                    <span><i class="fas fa-utensils"></i> ${recipe.mealType}</span>
                    <span><i class="fas fa-clock"></i> ${recipe.cookingTime} mins</span>
                    <span><i class="fas fa-globe"></i> ${recipe.cuisine}</span>
                </div>
                <div class="recipe-actions">
                    <button class="btn btn-primary view-recipe" data-id="${recipe.id}">
                        <i class="fas fa-book-open"></i> View Recipe
                    </button>
                    <button class="btn btn-secondary favorite-recipe" data-id="${recipe.id}">
                        <i class="${recipe.favorite ? 'fas' : 'far'} fa-heart"></i> Favorite
                    </button>
                </div>
            </div>
        `;
        
        recipesContainer.appendChild(recipeCard);
    });
    
    // Add event listeners to recipe buttons
    document.querySelectorAll('.view-recipe').forEach(button => {
        button.addEventListener('click', function() {
            const recipeId = parseInt(this.getAttribute('data-id'));
            viewRecipe(recipeId);
        });
    });
    
    document.querySelectorAll('.favorite-recipe').forEach(button => {
        button.addEventListener('click', function() {
            const recipeId = parseInt(this.getAttribute('data-id'));
            toggleFavorite(recipeId);
        });
    });
}

// Render orders
function renderOrders() {
    ordersListContainer.innerHTML = '';
    
    appData.orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <span class="order-id">${order.id}</span>
                    <div style="font-size: 0.9rem; color: #666;">${order.date}</div>
                </div>
                <span class="order-status status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
            </div>
            <div class="order-details">
                <div class="order-items">
                    <ul>
                        ${order.items.map(item => `
                            <li>
                                <span>${item.name} x${item.quantity}</span>
                                <span>₦${(item.price * item.quantity).toLocaleString()}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div style="text-align: center;">
                    <div style="font-weight: 600; margin-bottom: 5px;">Total</div>
                    <div style="font-size: 1.2rem; color: var(--nigerian-green);">₦${order.total.toLocaleString()}</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-weight: 600; margin-bottom: 5px;">Actions</div>
                    <div class="order-actions">
                        ${order.status === 'processing' ? 
                            '<button class="btn btn-primary" style="padding: 5px 10px; font-size: 0.8rem;">Track Order</button>' : 
                            '<button class="btn btn-secondary" style="padding: 5px 10px; font-size: 0.8rem;">Reorder</button>'
                        }
                    </div>
                </div>
            </div>
        `;
        
        ordersListContainer.appendChild(orderCard);
    });
}

// Render shopping list
function renderShoppingList() {
    shoppingListItems.innerHTML = '';
    
    appData.shoppingList.forEach((item, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <input type="checkbox" id="item-${index}" ${item.checked ? 'checked' : ''}>
                <label for="item-${index}" style="${item.checked ? 'text-decoration: line-through; color: #999;' : ''}">
                    ${item.item} - ${item.quantity}
                </label>
            </div>
            <button class="btn btn-secondary" style="padding: 3px 8px; font-size: 0.8rem;" data-index="${index}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        shoppingListItems.appendChild(listItem);
    });
    
    // Add event listeners to shopping list items
    document.querySelectorAll('#shopping-list-items input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const index = parseInt(this.id.replace('item-', ''));
            appData.shoppingList[index].checked = this.checked;
            renderShoppingList();
        });
    });
    
    document.querySelectorAll('#shopping-list-items button').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            appData.shoppingList.splice(index, 1);
            renderShoppingList();
        });
    });
}

// Render nutrition info
function renderNutritionInfo() {
    nutritionInfoContainer.innerHTML = '';
    
    nutritionData.forEach(item => {
        const nutritionCard = document.createElement('div');
        nutritionCard.className = 'nutrition-card';
        nutritionCard.innerHTML = `
            <h4 style="margin-bottom: 15px; color: var(--dark);">${item.food}</h4>
            <div class="nutrition-value">${item.calories}</div>
            <div class="nutrition-label">Calories</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 15px;">
                <div>
                    <div style="font-weight: 600; color: var(--nigerian-green);">${item.protein}</div>
                    <div style="font-size: 0.8rem; color: #666;">Protein</div>
                </div>
                <div>
                    <div style="font-weight: 600; color: var(--nigerian-green);">${item.carbs}</div>
                    <div style="font-size: 0.8rem; color: #666;">Carbs</div>
                </div>
                <div>
                    <div style="font-weight: 600; color: var(--nigerian-green);">${item.fat}</div>
                    <div style="font-size: 0.8rem; color: #666;">Fat</div>
                </div>
            </div>
        `;
        
        nutritionInfoContainer.appendChild(nutritionCard);
    });
}

// Add item to cart
function addToCart(foodId) {
    const foodItem = foodMenu.find(item => item.id === foodId);
    const existingItem = appData.cart.find(item => item.id === foodId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        appData.cart.push({
            id: foodItem.id,
            name: foodItem.name,
            price: foodItem.price,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(`${foodItem.name} added to cart!`, 'success');
}

// Update cart count
function updateCartCount() {
    const totalItems = appData.cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? 'var(--success)' : 'var(--primary)'};
        color: white;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// View recipe details
function viewRecipe(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    alert(`Recipe: ${recipe.name}\n\nCuisine: ${recipe.cuisine}\nMeal Type: ${recipe.mealType}\nCooking Time: ${recipe.cookingTime} mins\n\nIngredients: ${recipe.ingredients.join(', ')}`);
}

// Toggle recipe favorite status
function toggleFavorite(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    recipe.favorite = !recipe.favorite;
    
    // Update the button icon
    const button = document.querySelector(`.favorite-recipe[data-id="${recipeId}"] i`);
    if (button) {
        button.className = recipe.favorite ? 'fas fa-heart' : 'far fa-heart';
    }
    
    showNotification(recipe.favorite ? 'Recipe added to favorites!' : 'Recipe removed from favorites!', 'success');
}

// Set up event listeners
function setupEventListeners() {
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            
            // Update active navigation
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
            
            // Show selected section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${sectionId}-section`) {
                    section.classList.add('active');
                }
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinksContainer.classList.remove('active');
            }
        });
    });
    
    // Cart icon click
    cartIcon.addEventListener('click', () => {
        openCartModal();
    });
    
    // Close cart modal
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    // Clear cart
    clearCartBtn.addEventListener('click', () => {
        appData.cart = [];
        updateCartCount();
        renderCartItems();
        showNotification('Cart cleared!', 'success');
    });
    
    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (appData.cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        
        // Simulate checkout process
        const orderId = 'ORD-' + (appData.orders.length + 1).toString().padStart(3, '0');
        const total = appData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const newOrder = {
            id: orderId,
            date: new Date().toISOString().split('T')[0],
            items: [...appData.cart],
            total: total,
            status: 'pending'
        };
        
        appData.orders.unshift(newOrder);
        appData.cart = [];
        
        updateCartCount();
        renderCartItems();
        renderOrders();
        renderRecentOrders();
        
        cartModal.classList.remove('active');
        
        showNotification(`Order ${orderId} placed successfully! Total: ₦${total.toLocaleString()}`, 'success');
        
        // Switch to orders section
        document.querySelector('[data-section="orders"]').click();
    });
    
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });
    
    // Recipe search
    if (searchRecipesBtn) {
        searchRecipesBtn.addEventListener('click', filterRecipes);
    }
    if (recipeSearch) {
        recipeSearch.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                filterRecipes();
            }
        });
    }
    
    // Recipe filters
    if (mealTypeFilter) {
        mealTypeFilter.addEventListener('change', filterRecipes);
    }
    if (cuisineFilter) {
        cuisineFilter.addEventListener('change', filterRecipes);
    }
    if (cookingTimeFilter) {
        cookingTimeFilter.addEventListener('change', filterRecipes);
    }
    
    // Print shopping list
    if (printShoppingListBtn) {
        printShoppingListBtn.addEventListener('click', () => {
            window.print();
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
}

// Open cart modal and render cart items
function openCartModal() {
    renderCartItems();
    cartModal.classList.add('active');
}

// Render cart items in modal
function renderCartItems() {
    cartItems.innerHTML = '';
    
    if (appData.cart.length === 0) {
        cartItems.innerHTML = '<li style="text-align: center; padding: 30px; color: #666;">Your cart is empty</li>';
        cartTotal.textContent = '₦0.00';
        return;
    }
    
    appData.cart.forEach(item => {
        const cartItem = document.createElement('li');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div>₦${item.price.toLocaleString()} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="decrease-quantity" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="increase-quantity" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}" style="margin-left: 15px; color: var(--primary);">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Calculate total
    const total = appData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₦${total.toLocaleString()}`;
    
    // Add event listeners to cart item buttons
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const foodId = parseInt(this.getAttribute('data-id'));
            updateCartItemQuantity(foodId, -1);
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const foodId = parseInt(this.getAttribute('data-id'));
            updateCartItemQuantity(foodId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const foodId = parseInt(this.getAttribute('data-id'));
            removeCartItem(foodId);
        });
    });
}

// Update cart item quantity
function updateCartItemQuantity(foodId, change) {
    const cartItem = appData.cart.find(item => item.id === foodId);
    
    if (cartItem) {
        cartItem.quantity += change;
        
        if (cartItem.quantity <= 0) {
            // Remove item if quantity is 0 or less
            appData.cart = appData.cart.filter(item => item.id !== foodId);
        }
        
        updateCartCount();
        renderCartItems();
    }
}

// Remove item from cart
function removeCartItem(foodId) {
    appData.cart = appData.cart.filter(item => item.id !== foodId);
    updateCartCount();
    renderCartItems();
    showNotification('Item removed from cart!', 'success');
}

// Filter recipes based on search and filters
function filterRecipes() {
    const searchTerm = recipeSearch.value.toLowerCase();
    const mealType = mealTypeFilter.value;
    const cuisine = cuisineFilter.value;
    const cookingTime = cookingTimeFilter.value;
    
    let filteredRecipes = recipes;
    
    // Apply search filter
    if (searchTerm) {
        filteredRecipes = filteredRecipes.filter(recipe => 
            recipe.name.toLowerCase().includes(searchTerm) || 
            recipe.description.toLowerCase().includes(searchTerm) ||
            recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(searchTerm))
        );
    }
    
    // Apply meal type filter
    if (mealType) {
        filteredRecipes = filteredRecipes.filter(recipe => recipe.mealType === mealType);
    }
    
    // Apply cuisine filter
    if (cuisine) {
        filteredRecipes = filteredRecipes.filter(recipe => recipe.cuisine === cuisine);
    }
    
    // Apply cooking time filter
    if (cookingTime) {
        filteredRecipes = filteredRecipes.filter(recipe => recipe.cookingTime <= parseInt(cookingTime));
    }
    
    renderRecipes(filteredRecipes);
}

// Add CSS animations for notifications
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

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);