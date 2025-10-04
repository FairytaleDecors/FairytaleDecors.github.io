// Image paths for all pages
const IMAGES = {
    // Balloon Decorations
    balloons: {
        main: [
            'images/balloon-landscape.jpg',
            'images/balloon-portrait.jpeg'
        ],
        thumbnails: [
            'images/balloon-landscape.jpg',
            'images/balloon-portrait.jpeg'
        ],
        hero: 'images/balloon-landscape.jpg',
        about: 'images/balloon-portrait.jpeg'
    },

    // Pumpkin Decorations
    pumpkins: {
        main: [
            'images/pumpkin-landscape.webp',
            'images/pumpkin-portrait.webp'
        ],
        thumbnails: [
            'images/pumpkin-landscape.webp',
            'images/pumpkin-portrait.webp'
        ],
        hero: 'images/pumpkin-landscape.webp',
        about: 'images/pumpkin-portrait.webp'
    },

    // Notary Services - temporarily using balloon image until notary image is added
    notary: {
        main: [
            'images/balloon-landscape.jpg'  // Temporary placeholder
        ],
        thumbnails: [
            'images/balloon-landscape.jpg'  // Temporary placeholder
        ],
        hero: 'images/balloon-landscape.jpg',  // Temporary placeholder
        about: 'images/balloon-portrait.jpeg'  // Temporary placeholder
    },

    // Common Images - temporarily commented out until images are added
    common: {
        logo: 'images/balloon-landscape.jpg',  // Temporary placeholder
        favicon: 'images/balloon-landscape.jpg'  // Temporary placeholder
    }
};

// Function to get the full path for an image
function getImagePath(category, type, index = null) {
    if (index !== null) {
        // For arrays of images (main and thumbnails)
        return IMAGES[category][type][index];
    } else if (type) {
        // For single images (hero, about, etc.)
        return IMAGES[category][type];
    } else {
        // For common images
        return IMAGES.common[category];
    }
}

// Function to get all images for a category
function getAllImages(category) {
    return IMAGES[category];
}

// Function to initialize gallery
function initializeGallery(category) {
    const thumbnailContainer = document.getElementById('thumbnailContainer');
    const mainImage = document.getElementById('mainImage');
    if (!thumbnailContainer || !mainImage) return;

    const images = getAllImages(category);
    if (!images) return;

    // Clear existing thumbnails
    thumbnailContainer.innerHTML = '';
    
    // Create thumbnails
    images.thumbnails.forEach((image, index) => {
        const col = document.createElement('div');
        col.className = 'col-6 col-md-4 col-lg-2-4';
        
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail-item' + (index === 0 ? ' active' : '');
        thumbnail.onclick = function() { updateMainImage(this); };
        
        const img = document.createElement('img');
        img.src = getImagePath(category, 'thumbnails', index);
        img.alt = `${category.charAt(0).toUpperCase() + category.slice(1)} ${index + 1}`;
        img.className = 'img-fluid rounded-2';
        img.style.cssText = 'width: 100%; height: 150px; object-fit: cover;';
        
        thumbnail.appendChild(img);
        col.appendChild(thumbnail);
        thumbnailContainer.appendChild(col);
    });

    // Set initial main image
    if (images.main.length > 0) {
        mainImage.src = getImagePath(category, 'main', 0);
        mainImage.alt = `${category.charAt(0).toUpperCase() + category.slice(1)} 1`;
    }
}

// Function to update main image
function updateMainImage(thumbnail) {
    const mainImage = document.getElementById('mainImage');
    const thumbnailImg = thumbnail.querySelector('img');
    
    // Update main image source and alt text
    mainImage.src = thumbnailImg.src;
    mainImage.alt = thumbnailImg.alt;

    // Remove active class from all thumbnails
    document.querySelectorAll('.thumbnail-item').forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked thumbnail
    thumbnail.classList.add('active');

    // Scroll main image into view smoothly
    mainImage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Export the functions and data
window.IMAGES = IMAGES;
window.getImagePath = getImagePath;
window.getAllImages = getAllImages;
window.initializeGallery = initializeGallery;
window.updateMainImage = updateMainImage; 