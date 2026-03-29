// Persistent storing for liked restaurants!
// Heheha! Bad code practices...
const LIKED_CARDS_KEY = 'kaki_liked_cards';

function getStoredSet() {
    const stored = localStorage.getItem(LIKED_CARDS_KEY);
    if (stored) {
        return new Set(JSON.parse(stored));
    }
    return new Set();
}

const likedCardsSet = getStoredSet();

// Helper to save the Set back to localStorage
function saveSet() {
    localStorage.setItem(LIKED_CARDS_KEY, JSON.stringify(Array.from(likedCardsSet)));
}

// Add to Set
function addLikedCard(restaurantName) {
    likedCardsSet.add(restaurantName);
    saveSet();
}

// Remove from Set (if disliked later)
function removeLikedCard(restaurantName) {
    likedCardsSet.delete(restaurantName);
    saveSet();
}

// Get array of liked cards for rendering
function getLikedCardsList() {
    return Array.from(likedCardsSet);
}