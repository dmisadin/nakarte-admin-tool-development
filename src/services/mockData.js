export const GAME_TYPES = ['Treseta', 'Briskula', 'Meksiko', 'Bela'];
export const ITEM_TYPES = ['Emote', 'Avatar', 'Table', 'CardBack'];

// Generate some random stats
const generateStats = () => {
    return {
        activeConnections: 1243,
        activePlayers: 856,
        totalPlayers: {
            all: 54300,
            month: 1200,
            week: 350,
            day: 45
        },
        totalGames: {
            all: 125000,
            month: 15000,
            week: 4200,
            day: 650
        },
        gamesByType: {
            Treseta: { all: 40000, month: 5000, week: 1200, day: 200 },
            Briskula: { all: 35000, month: 4500, week: 1100, day: 180 },
            Meksiko: { all: 20000, month: 2500, week: 800, day: 100 },
            Bela: { all: 30000, month: 3000, week: 1100, day: 170 }
        }
    };
};

export const stats = generateStats();

// Generate Users
export const generateUsers = (count = 50) => {
    return Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        username: `Player_${i + 1}`,
        email: `player${i + 1}@example.com`,
        coins: Math.floor(Math.random() * 10000),
        diamonds: Math.floor(Math.random() * 500),
        isBanned: Math.random() < 0.05,
        ownedItems: [
            { id: 1, type: 'Avatar', name: 'Basic Avatar' },
            { id: 0, type: 'CardBack', name: 'Standard Red' }
        ]
    }));
};

export const initialUsers = generateUsers();

// Initial Items with availability status
export const initialItems = {
    Emote: [
        { id: 0, name: 'Thumbs Up', price: 100, currency: 'coins', sprite: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop', isActive: true },
        { id: 1, name: 'Angry', price: 200, currency: 'coins', sprite: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=100&h=100&fit=crop', isActive: true }
    ],
    Avatar: [
        { id: 0, name: 'Novice', price: 0, currency: 'coins', sprite: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', isActive: true },
        { id: 1, name: 'Pro', price: 50, currency: 'diamonds', sprite: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop', isActive: true }
    ],
    Table: [
        { id: 0, name: 'Green Felt', price: 500, currency: 'coins', sprite: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=100&h=100&fit=crop', isActive: true }
    ],
    CardBack: [
        { id: 0, name: 'Classic Blue', price: 100, currency: 'coins', sprite: 'https://images.unsplash.com/photo-1620336655052-b579708061e9?w=100&h=100&fit=crop', isActive: true }
    ]
};