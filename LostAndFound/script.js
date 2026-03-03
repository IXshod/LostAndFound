// Lost and Found Tunisia 

// Translations 
const translations = {
    en: {
        site_title: "Missing Belongings Tunisia",
        site_description: "Help others find their lost belongings in Tunisia",
        home: "Home",
        post_missing_item: "Post Missing Item",
        search: "Search",
        home: "Home",
        post_missing_item: "Post Missing Item",
        search: "Search",
        welcome_title: "Welcome to Missing Belongings Tunisia",
        welcome_text1: "Have you lost something important? Or found an item that belongs to someone else?",
        welcome_text2: "Post your missing belongings here and help reunite people with their lost items across Tunisia.",
        total_posts: "Total Posts",
        locations: "Locations",
        categories: "Categories",
        recent_missing_items: "Recent Missing Items",
        post_missing_item_title: "Post a Missing Item",
        item_name: "Item Name",
        category: "Category",
        select_category: "Select Category",
        description: "Description",
        location_tunisia: "Location in Tunisia",
        select_governorate: "Select Governorate",
        contact_info: "Contact Information",
        date_lost_found: "Date Lost/Found",
        reward_optional: "Reward (Optional)",
        post_item: "Post Item",
        search_missing_items: "Search Missing Items",
        search_placeholder: "Search by item name or description...",
        all_categories: "All Categories",
        all_locations: "All Locations",
        login_title: "Login",
        signup_title: "Create Account",
        full_name: "Full Name",
        email: "Email",
        password: "Password",
        phone: "Phone Number",
        login: "Login",
        signup: "Create Account",
        no_account: "Don't have an account? Sign up",
        have_account: "Already have an account? Login",
        electronics: "Electronics",
        documents: "Documents",
        clothing: "Clothing",
        accessories: "Accessories",
        pets: "Pets",
        other: "Other",
        tunis: "Tunis",
        ariana: "Ariana",
        "ben-arous": "Ben Arous",
        manouba: "La Manouba",
        nabeul: "Nabeul",
        zaghouan: "Zaghouan",
        bizerte: "Bizerte",
        beja: "Béja",
        jendouba: "Jendouba",
        kef: "Le Kef",
        siliana: "Siliana",
        kairouan: "Kairouan",
        kasserine: "Kasserine",
        "sidi-bouzid": "Sidi Bouzid",
        sousse: "Sousse",
        monastir: "Monastir",
        mahdia: "Mahdia",
        sfax: "Sfax",
        gabes: "Gabès",
        medenine: "Médenine",
        tataouine: "Tataouine",
        gbeli: "Gafsa",
        tozeur: "Tozeur",
        kebili: "Kébili"
    },
    fr: {
        site_title: "Objets Perdus Tunisie",
        site_description: "Aidez les autres à retrouver leurs objets perdus en Tunisie",
        home: "Accueil",
        post_missing_item: "Publier un objet perdu",
        search: "Rechercher",
        login_signup: "Connexion / Inscription",
        logout: "Déconnexion",
        welcome_title: "Bienvenue sur Objets Perdus Tunisie",
        welcome_text1: "Avez-vous perdu quelque chose d'important ? Ou trouvé un objet appartenant à quelqu'un d'autre ?",
        welcome_text2: "Publiez vos objets perdus ici et aidez à réunir les gens avec leurs objets perdus à travers la Tunisie.",
        total_posts: "Total des publications",
        locations: "Emplacements",
        categories: "Catégories",
        recent_missing_items: "Objets perdus récents",
        post_missing_item_title: "Publier un objet perdu",
        item_name: "Nom de l'objet",
        category: "Catégorie",
        select_category: "Sélectionner une catégorie",
        description: "Description",
        location_tunisia: "Emplacement en Tunisie",
        select_governorate: "Sélectionner un gouvernorat",
        contact_info: "Informations de contact",
        date_lost_found: "Date perdue/trouvée",
        reward_optional: "Récompense (optionnel)",
        post_item: "Publier l'objet",
        search_missing_items: "Rechercher des objets perdus",
        search_placeholder: "Rechercher par nom d'objet ou description...",
        all_categories: "Toutes les catégories",
        all_locations: "Tous les emplacements",
        login_title: "Connexion",
        signup_title: "Créer un compte",
        full_name: "Nom complet",
        email: "Email",
        password: "Mot de passe",
        phone: "Numéro de téléphone",
        login: "Se connecter",
        signup: "Créer un compte",
        no_account: "Pas de compte ? S'inscrire",
        have_account: "Déjà un compte ? Se connecter",
        electronics: "Électronique",
        documents: "Documents",
        clothing: "Vêtements",
        accessories: "Accessoires",
        pets: "Animaux",
        other: "Autre",
        tunis: "Tunis",
        ariana: "Ariana",
        "ben-arous": "Ben Arous",
        manouba: "La Manouba",
        nabeul: "Nabeul",
        zaghouan: "Zaghouan",
        bizerte: "Bizerte",
        beja: "Béja",
        jendouba: "Jendouba",
        kef: "Le Kef",
        siliana: "Siliana",
        kairouan: "Kairouan",
        kasserine: "Kasserine",
        "sidi-bouzid": "Sidi Bouzid",
        sousse: "Sousse",
        monastir: "Monastir",
        mahdia: "Mahdia",
        sfax: "Sfax",
        gabes: "Gabès",
        medenine: "Médenine",
        tataouine: "Tataouine",
        gbeli: "Gafsa",
        tozeur: "Tozeur",
        kebili: "Kébili",
        item_posted_success: "Objet publié avec succès !",
        no_items_posted: "Aucun objet publié pour le moment. Soyez le premier à publier un objet perdu !",
        no_items_found: "Aucun objet trouvé correspondant à vos critères.",
        logout_success: "Déconnexion réussie",
        invalid_credentials: "Email ou mot de passe invalide",
        email_registered: "Email déjà enregistré",
        account_created: "Compte créé avec succès !",
        login_success: "Connexion réussie !"
    }
};

// langage utilisé par défaut
let currentLang = localStorage.getItem('language') || 'en';

// DOM Elements
const languageModal = document.getElementById('languageModal');
const homeBtn = document.getElementById('homeBtn');
const postBtn = document.getElementById('postBtn');
const searchBtn = document.getElementById('searchBtn');
const myThingsBtn = document.getElementById('myThingsBtn');

const homeSection = document.getElementById('homeSection');
const postSection = document.getElementById('postSection');
const searchSection = document.getElementById('searchSection');
const myThingsSection = document.getElementById('myThingsSection');

const postForm = document.getElementById('postForm');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const filterLocation = document.getElementById('filterLocation');
const addPostBtn = document.getElementById('addPostBtn');

const recentPostsList = document.getElementById('recentPostsList');
const searchResults = document.getElementById('searchResults');
const myPostsList = document.getElementById('myPostsList');

const totalPostsEl = document.getElementById('totalPosts');
const totalLocationsEl = document.getElementById('totalLocations');
const totalCategoriesEl = document.getElementById('totalCategories');

// Data storage 
let posts = JSON.parse(localStorage.getItem('missingItemsPosts')) || [];

// Navigation functionality
function showSection(sectionToShow) {
    // Hide all sections
    [homeSection, postSection, searchSection, myThingsSection].forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav buttons
    [homeBtn, postBtn, searchBtn, myThingsBtn].forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    sectionToShow.classList.add('active');

    // Add active class to corresponding button
    if (sectionToShow === homeSection) homeBtn.classList.add('active');
    if (sectionToShow === postSection) postBtn.classList.add('active');
    if (sectionToShow === searchSection) searchBtn.classList.add('active');
    if (sectionToShow === myThingsSection) myThingsBtn.classList.add('active');
}

// Event listeners for navigation
homeBtn.addEventListener('click', () => showSection(homeSection));
postBtn.addEventListener('click', () => showSection(postSection));
searchBtn.addEventListener('click', () => showSection(searchSection));
myThingsBtn.addEventListener('click', () => showSection(myThingsSection));
addPostBtn.addEventListener('click', () => showSection(postSection));

// Form submission
postForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const newPost = {
        id: Date.now(),
        itemName: formData.get('itemName'),
        category: formData.get('category'),
        description: formData.get('description'),
        location: formData.get('location'),
        contactInfo: formData.get('contactInfo'),
        dateLost: formData.get('dateLost'),
        reward: formData.get('reward'),
        timestamp: new Date().toISOString()
    };

    // Add to posts array
    posts.unshift(newPost); // Add to beginning for recent posts

    // Save to localStorage
    localStorage.setItem('missingItemsPosts', JSON.stringify(posts));

    // Reset form
    this.reset();

    // Show success message
    showMessage(translations[currentLang].item_posted_success || 'Item posted successfully!', 'success');

    // Update displays
    updateStats();
    displayRecentPosts();
    displaySearchResults();
    displayMyPosts();

    // Switch to home section
    setTimeout(() => showSection(homeSection), 2000);
});

// Search functionality
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryFilter = filterCategory.value;
    const locationFilter = filterLocation.value;

    let filteredPosts = posts.filter(post => {
        const matchesSearch = !searchTerm ||
            post.itemName.toLowerCase().includes(searchTerm) ||
            post.description.toLowerCase().includes(searchTerm);

        const matchesCategory = !categoryFilter || post.category === categoryFilter;
        const matchesLocation = !locationFilter || post.location === locationFilter;

        return matchesSearch && matchesCategory && matchesLocation;
    });

    displaySearchResults(filteredPosts);
}

// Event listeners for search
searchInput.addEventListener('input', performSearch);
filterCategory.addEventListener('change', performSearch);
filterLocation.addEventListener('change', performSearch);

// Display functions
function displayRecentPosts() {
    recentPostsList.innerHTML = '';

    if (posts.length === 0) {
        recentPostsList.innerHTML = `<p class="loading">${translations[currentLang].no_items_posted || 'No items posted yet. Be the first to post a missing item!'}</p>`;
        return;
    }

    const recentPosts = posts.slice(0, 6); // Show only 6 most recent

    recentPosts.forEach(post => {
        const postCard = createPostCard(post);
        recentPostsList.appendChild(postCard);
    });
}

function displaySearchResults(filteredPosts = posts) {
    searchResults.innerHTML = '';

    if (filteredPosts.length === 0) {
        searchResults.innerHTML = '<p class="loading">No items found matching your criteria.</p>';
        return;
    }

    filteredPosts.forEach(post => {
        const postCard = createPostCard(post);
        searchResults.appendChild(postCard);
    });
}

function displayMyPosts() {
    myPostsList.innerHTML = '';

    if (posts.length === 0) {
        myPostsList.innerHTML = '<p class="loading">No items posted yet. Click "Add Post" to post your first missing item!</p>';
        return;
    }

    posts.forEach(post => {
        const postCard = createMyPostCard(post);
        myPostsList.appendChild(postCard);
    });
}

function createPostCard(post) {
    const postCard = document.createElement('div');
    postCard.className = 'post-card';

    const categoryNames = {
        electronics: 'Electronics',
        documents: 'Documents',
        clothing: 'Clothing',
        accessories: 'Accessories',
        pets: 'Pets',
        other: 'Other'
    };

    const locationNames = {
        tunis: 'Tunis',
        ariana: 'Ariana',
        'ben-arous': 'Ben Arous',
        manouba: 'La Manouba',
        nabeul: 'Nabeul',
        zaghouan: 'Zaghouan',
        bizerte: 'Bizerte',
        beja: 'Béja',
        jendouba: 'Jendouba',
        kef: 'Le Kef',
        siliana: 'Siliana',
        kairouan: 'Kairouan',
        kasserine: 'Kasserine',
        'sidi-bouzid': 'Sidi Bouzid',
        sousse: 'Sousse',
        monastir: 'Monastir',
        mahdia: 'Mahdia',
        sfax: 'Sfax',
        gabes: 'Gabès',
        medenine: 'Médenine',
        tataouine: 'Tataouine',
        gbel: 'Gafsa',
        tozeur: 'Tozeur',
        kebili: 'Kébili'
    };

    const formattedDate = new Date(post.dateLost).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    postCard.innerHTML = `
        <h4>${post.itemName}</h4>
        <span class="category">${categoryNames[post.category] || post.category}</span>
        <div class="location">
            <i class="fas fa-map-marker-alt"></i>
            ${locationNames[post.location] || post.location}
        </div>
        <div class="date">
            <i class="fas fa-calendar"></i>
            Lost/Found: ${formattedDate}
        </div>
        <p class="description">${post.description}</p>
        <div class="contact">
            <i class="fas fa-phone"></i>
            <strong>Contact:</strong> ${post.contactInfo}
        </div>
        ${post.reward ? `<div class="reward"><i class="fas fa-gift"></i> Reward: ${post.reward}</div>` : ''}
    `;

    return postCard;
}

function createMyPostCard(post) {
    const postCard = document.createElement('div');
    postCard.className = post.found ? 'post-card found' : 'post-card';

    const categoryNames = {
        electronics: 'Electronics',
        documents: 'Documents',
        clothing: 'Clothing',
        accessories: 'Accessories',
        pets: 'Pets',
        other: 'Other'
    };

    const locationNames = {
        tunis: 'Tunis',
        ariana: 'Ariana',
        'ben-arous': 'Ben Arous',
        manouba: 'La Manouba',
        nabeul: 'Nabeul',
        zaghouan: 'Zaghouan',
        bizerte: 'Bizerte',
        beja: 'Béja',
        jendouba: 'Jendouba',
        kef: 'Le Kef',
        siliana: 'Siliana',
        kairouan: 'Kairouan',
        kasserine: 'Kasserine',
        'sidi-bouzid': 'Sidi Bouzid',
        sousse: 'Sousse',
        monastir: 'Monastir',
        mahdia: 'Mahdia',
        sfax: 'Sfax',
        gabes: 'Gabès',
        medenine: 'Médenine',
        tataouine: 'Tataouine',
        gbel: 'Gafsa',
        tozeur: 'Tozeur',
        kebili: 'Kébili'
    };

    const formattedDate = new Date(post.dateLost).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    postCard.innerHTML = `
        <h4>${post.itemName}</h4>
        <span class="category">${categoryNames[post.category] || post.category}</span>
        <div class="location">
            <i class="fas fa-map-marker-alt"></i>
            ${locationNames[post.location] || post.location}
        </div>
        <div class="date">
            <i class="fas fa-calendar"></i>
            Lost/Found: ${formattedDate}
        </div>
        <p class="description">${post.description}</p>
        <div class="contact">
            <i class="fas fa-phone"></i>
            <strong>Contact:</strong> ${post.contactInfo}
        </div>
        ${post.reward ? `<div class="reward"><i class="fas fa-gift"></i> Reward: ${post.reward}</div>` : ''}
        ${post.found ? '<div class="found-badge"><i class="fas fa-check-circle"></i> Item Found!</div>' : ''}
        <div class="post-actions">
            <button class="edit-btn" onclick="editPost(${post.id})"><i class="fas fa-edit"></i> Edit</button>
            ${!post.found ? `<button class="found-btn" onclick="markAsFound(${post.id})"><i class="fas fa-check-circle"></i> Item Found</button>` : ''}
        </div>
    `;

    return postCard;
}

function editPost(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    // Populate form with post data
    document.getElementById('itemName').value = post.itemName;
    document.getElementById('category').value = post.category;
    document.getElementById('description').value = post.description;
    document.getElementById('location').value = post.location;
    document.getElementById('contactInfo').value = post.contactInfo;
    document.getElementById('dateLost').value = post.dateLost;
    document.getElementById('reward').value = post.reward;

    // Switch to post section
    showSection(postSection);

    // Change submit button to update
    const submitBtn = document.querySelector('#postForm button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Item';
    submitBtn.onclick = () => updatePost(postId);
}

function updatePost(postId) {
    const postIndex = posts.findIndex(p => p.id === postId);
    if (postIndex === -1) return;

    const formData = new FormData(document.getElementById('postForm'));
    posts[postIndex] = {
        id: postId,
        itemName: formData.get('itemName'),
        category: formData.get('category'),
        description: formData.get('description'),
        location: formData.get('location'),
        contactInfo: formData.get('contactInfo'),
        dateLost: formData.get('dateLost'),
        reward: formData.get('reward'),
        timestamp: posts[postIndex].timestamp
    };

    localStorage.setItem('missingItemsPosts', JSON.stringify(posts));

    // Reset form and button
    document.getElementById('postForm').reset();
    const submitBtn = document.querySelector('#postForm button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Item';
    submitBtn.onclick = null;

    // Update displays
    updateStats();
    displayRecentPosts();
    displaySearchResults();
    displayMyPosts();

    showMessage('Post updated successfully!', 'success');
    setTimeout(() => showSection(myThingsSection), 2000);
}

function markAsFound(postId) {
    const postIndex = posts.findIndex(p => p.id === postId);
    if (postIndex === -1) return;

    // Mark as found by adding a found timestamp
    posts[postIndex].found = new Date().toISOString();

    localStorage.setItem('missingItemsPosts', JSON.stringify(posts));

    // Update displays
    updateStats();
    displayRecentPosts();
    displaySearchResults();
    displayMyPosts();

    showMessage('Item marked as found! Congratulations!', 'success');
}

function updateStats() {
    totalPostsEl.textContent = posts.length;

    // Count unique locations
    const locations = new Set(posts.map(post => post.location));
    totalLocationsEl.textContent = locations.size;

    // Count unique categories
    const categories = new Set(posts.map(post => post.category));
    totalCategoriesEl.textContent = categories.size;
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}`;
    messageEl.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;

    // Insert at the top of the main content
    const main = document.querySelector('main');
    main.insertBefore(messageEl, main.firstChild);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.remove();
        }
    }, 5000);
}

// Initialize the application
function init() {
    updateStats();
    displayRecentPosts();
    displaySearchResults();
    displayMyPosts();

    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dateLost').value = today;

    // Check for pending deletions
    checkPendingDeletions();
}

function checkPendingDeletions() {
    const deletionTimers = JSON.parse(localStorage.getItem('deletionTimers')) || {};
    const now = Date.now();

    for (const [postId, deletionTime] of Object.entries(deletionTimers)) {
        if (deletionTime <= now) {
            // Time's up, delete immediately
            deletePost(parseInt(postId));
        } else {
            // Restart countdown
            startCountdown(parseInt(postId), deletionTime);
        }
    }
}

// selection du langage ya francais ya english
function initLanguage() {
    if (!localStorage.getItem('language')) {
        languageModal.style.display = 'block';
    } else {
        init();
    }
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    languageModal.style.display = 'none';
    updateLanguage();
    init();
}

function updateLanguage() {
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });

    
    document.querySelectorAll('option[data-i18n]').forEach(option => {
        const key = option.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            option.textContent = translations[currentLang][key];
        }
    });
}


document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        setLanguage(lang);
    });
});


document.addEventListener('DOMContentLoaded', initLanguage);

if (posts.length === 0) {
    const samplePosts = [
        {
            id: 1,
            itemName: 'Black Leather Wallet',
            category: 'accessories',
            description: 'Brown leather wallet with credit cards and ID. Found near Habib Bourguiba Avenue in Tunis.',
            location: 'tunis',
            contactInfo: '+216 12 345 678',
            dateLost: '2024-01-15',
            reward: '50 TND',
            timestamp: new Date().toISOString()
        },
        {
            id: 2,
            itemName: 'iPhone 12 Pro',
            category: 'electronics',
            description: 'Silver iPhone 12 Pro with black case. Lost at Sousse beach.',
            location: 'sousse',
            contactInfo: 'email@example.com',
            dateLost: '2024-01-10',
            reward: '200 TND',
            timestamp: new Date().toISOString()
        },
        {
            id: 3,
            itemName: 'National ID Card',
            category: 'documents',
            description: 'Tunisian national ID card belonging to Ahmed Ben Ali.',
            location: 'sfax',
            contactInfo: '+216 98 765 432',
            dateLost: '2024-01-08',
            reward: '',
            timestamp: new Date().toISOString()
        }
    ];

    posts = samplePosts;
    localStorage.setItem('missingItemsPosts', JSON.stringify(posts));
    updateStats();
    displayRecentPosts();
    displaySearchResults();
}
