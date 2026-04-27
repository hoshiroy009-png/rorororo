// Showcase Page Functionality

// Filter functionality
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get filter value
        const filterValue = this.getAttribute('data-filter');
        
        // Filter cards
        filterCards(filterValue);
    });
});

function filterCards(filterValue) {
    const cards = document.querySelectorAll('.anime-card');
    
    cards.forEach(card => {
        card.style.animation = 'none';
        setTimeout(() => {
            if (filterValue === 'all') {
                card.style.display = 'flex';
                card.style.animation = 'fadeIn 0.6s ease-out';
            } else if (card.getAttribute('data-category') === filterValue) {
                card.style.display = 'flex';
                card.style.animation = 'fadeIn 0.6s ease-out';
            } else {
                card.style.display = 'none';
            }
        }, 10);
    });
}

// Add hover effects with mouse tracking
document.querySelectorAll('.anime-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(-15px)';
    });
});

// Smooth scroll animation on page load
window.addEventListener('load', () => {
    document.querySelectorAll('.anime-card').forEach((card, index) => {
        card.style.animation = `fadeIn 0.6s ease-out ${index * 0.05}s backwards`;
    });
});

// Add keyboard navigation
let currentFocusIndex = 0;
const cards = document.querySelectorAll('.anime-card');

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        currentFocusIndex = (currentFocusIndex + 1) % cards.length;
        cards[currentFocusIndex].focus();
    } else if (e.key === 'ArrowLeft') {
        currentFocusIndex = (currentFocusIndex - 1 + cards.length) % cards.length;
        cards[currentFocusIndex].focus();
    }
});

// Add click animation
document.querySelectorAll('.anime-card').forEach(card => {
    card.addEventListener('click', function() {
        // Add a subtle animation effect
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'cardClick 0.3s ease-out';
        }, 10);
    });
});

// Add new animation
const style = document.createElement('style');
style.textContent = `
    @keyframes cardClick {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);
