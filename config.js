// config.js - AnimeVerse Configuration File
// Modify this file to customize your website

const CONFIG = {
    // Site Information
    SITE_NAME: 'AnimeVerse',
    SITE_DESCRIPTION: 'Your ultimate hub for anime and donghua',
    
    // Colors (Update these to match your brand)
    COLORS: {
        primary: '#8b5cf6',      // Purple
        secondary: '#ec4899',    // Pink
        accent: '#06b6d4',       // Cyan
        dark_bg: '#0f172a',      // Dark background
        light_bg: '#1e293b',     // Light background
        text_light: '#e2e8f0',   // Light text
        text_dark: '#0f172a'     // Dark text
    },

    // 3D Animation Settings
    ANIMATION: {
        cameraSpeed: 0.0001,
        floatingSpeed: 0.002,
        floatingAmount: 0.02,
        rotationIntensity: 0.01,
        numCubes: 8,
        lightIntensity: {
            ambient: 0.5,
            point1: 1,
            point2: 0.8,
            point3: 0.6
        }
    },

    // Showcase Settings
    SHOWCASE: {
        itemsPerRow: 'auto-fill',
        minItemWidth: 250,
        cardAnimationDuration: 0.3,
        hoverScale: 1.05
    },

    // Anime Data Example (Add your anime here)
    ANIME_DATA: [
        {
            id: 1,
            title: 'Attack on Titan',
            category: 'anime',
            rating: 9.0,
            description: 'Epic adventure with stunning visuals',
            image: 'https://via.placeholder.com/250x350?text=Attack+on+Titan',
            tags: ['Action', 'Adventure', 'Dark']
        },
        {
            id: 2,
            title: 'Demon Slayer',
            category: 'anime',
            rating: 8.8,
            description: 'Beautiful animation and action sequences',
            image: 'https://via.placeholder.com/250x350?text=Demon+Slayer',
            tags: ['Action', 'Supernatural']
        },
        {
            id: 3,
            title: 'Heaven Official\'s Blessing',
            category: 'donghua',
            rating: 8.5,
            description: 'Heavenly story with stunning art',
            image: 'https://via.placeholder.com/250x350?text=Heaven+Official',
            tags: ['Fantasy', 'Romance', 'Adventure']
        }
        // Add more anime/donghua here
    ],

    // Navigation Links
    NAV_LINKS: [
        { label: 'Home', href: 'index.html' },
        { label: 'Showcase', href: 'showcase.html' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' }
    ],

    // Feature Cards
    FEATURES: [
        {
            icon: '🎬',
            title: 'Premium Anime',
            description: 'Access thousands of anime titles with stunning visuals'
        },
        {
            icon: '🐉',
            title: 'Donghua Collection',
            description: 'Explore incredible Chinese animations and stories'
        },
        {
            icon: '✨',
            title: '3D Experience',
            description: 'Immersive 3D animations bring content to life'
        }
    ],

    // Social Links (Optional)
    SOCIAL_LINKS: {
        twitter: 'https://twitter.com',
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        discord: 'https://discord.com'
    },

    // Contact Information
    CONTACT: {
        email: 'contact@animeverse.com',
        phone: '+1 234 567 8900',
        address: 'Your Address Here'
    },

    // API Endpoints (if using backend)
    API: {
        baseURL: 'http://localhost:3000/api',
        endpoints: {
            anime: '/anime',
            donghua: '/donghua',
            trending: '/trending',
            search: '/search'
        }
    },

    // Feature Flags
    FEATURES_ENABLED: {
        darkMode: true,
        userLogin: false,
        watchlist: false,
        comments: false,
        search: true
    }
};

// Export for use in other files (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
