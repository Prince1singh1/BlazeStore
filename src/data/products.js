export const categories = [
    { id: 'ranks', name: 'Ranks', icon: 'Shield' },
    { id: 'coins', name: 'BlazeCoins', icon: 'Coins' },
    { id: 'keys', name: 'Crate Keys', icon: 'Key' },
    { id: 'tags', name: 'Seasonal Tags', icon: 'Tag' },
    { id: 'giftcards', name: 'Gift Cards', icon: 'Gift' },
];

export const products = [
    // Ranks
    {
        id: 'rank-champion',
        category: 'ranks',
        name: 'CHAMPION',
        price: 99,
        description: 'The starting rank with essential perks.',
        icon: '🏆',
        features: [
            'Bronze Prefix',
            'Access to /kit champion',
            '2 Utility Homes',
            'Priority Queue Low'
        ]
    },
    {
        id: 'rank-deadliest',
        category: 'ranks',
        name: 'DEADLIEST',
        price: 150,
        description: 'A deadly choice for serious players.',
        icon: '💀',
        features: [
            'Silver Prefix',
            'Access to /kit deadliest',
            '3 Utility Homes',
            'Access to /feed'
        ]
    },
    {
        id: 'rank-warrior',
        category: 'ranks',
        name: 'WARRIOR',
        price: 199,
        description: 'Battle-hardened and ready for war.',
        icon: '⚔️',
        features: [
            'Gold Prefix',
            'Access to /kit warrior',
            '5 Utility Homes',
            'Access to /workbench'
        ]
    },
    {
        id: 'rank-supreme',
        category: 'ranks',
        name: 'SUPREME',
        price: 250,
        description: 'Supreme status amongst the commoners.',
        icon: '✨',
        features: [
            'Diamond Prefix',
            'Access to /kit supreme',
            '8 Utility Homes',
            'Access to /condense'
        ]
    },
    {
        id: 'rank-king',
        category: 'ranks',
        name: 'KING',
        price: 399,
        description: 'Rule the server with royal authority.',
        icon: '👑',
        features: [
            'Emerald Prefix',
            'Access to /kit king',
            '12 Utility Homes',
            'Access to /fly in claims'
        ]
    },
    {
        id: 'rank-thunder',
        category: 'ranks',
        name: 'THUNDER',
        price: 499,
        description: 'The ultimate power of the storm.',
        icon: '⚡',
        features: [
            'Lightning Prefix',
            'Access to /kit thunder',
            'Unlimited Homes',
            'Special Chat Color'
        ]
    },

    // BlazeCoins
    {
        id: 'coins-500',
        category: 'coins',
        name: '500 BlazeCoins',
        price: 50,
        description: 'A small pouch of coins.',
        icon: '💰',
        bonus: ''
    },
    {
        id: 'coins-1000',
        category: 'coins',
        name: '1000 BlazeCoins',
        price: 100,
        description: 'A stack of shiny coins.',
        icon: '💰',
        bonus: '+100 Bonus'
    },
    {
        id: 'coins-2000',
        category: 'coins',
        name: '2000 BlazeCoins',
        price: 160,
        description: 'A chest of BlazeCoins.',
        icon: '💰',
        bonus: '+500 Bonus'
    },
    {
        id: 'coins-5000',
        category: 'coins',
        name: '5000 BlazeCoins',
        price: 280,
        description: 'A hoarder\'s worth of coins.',
        icon: '💰',
        bonus: '+1500 Bonus'
    },

    // Crate Keys
    {
        id: 'key-ultimate',
        category: 'keys',
        name: 'Ultimate Key',
        price: 20,
        description: 'Unlocks the Ultimate Crate at spawn.',
        icon: '🔑'
    },
    {
        id: 'key-spawner',
        category: 'keys',
        name: 'Spawner Key',
        price: 25,
        description: 'Unlocks the Spawner Crate.',
        icon: '🔑'
    },
    {
        id: 'key-rare',
        category: 'keys',
        name: 'Rare Key',
        price: 30,
        description: 'Unlocks the Rare Crate.',
        icon: '🔑'
    },
    {
        id: 'key-koth',
        category: 'keys',
        name: 'KOTH Key',
        price: 35,
        description: 'Special key from King of the Hill.',
        icon: '🔑'
    },

    // Seasonal Tags
    {
        id: 'tag-elf',
        category: 'tags',
        name: 'Elf Tag',
        price: 15,
        description: 'Festive Elf tag for your name.',
        icon: '🧝'
    },
    {
        id: 'tag-grinch',
        category: 'tags',
        name: 'Grinch Tag',
        price: 15,
        description: 'Green Grinch tag for holiday fun.',
        icon: '👺'
    },
    {
        id: 'tag-santa',
        category: 'tags',
        name: 'Santa Tag',
        price: 20,
        description: 'The ultimate Christmas tag.',
        icon: '🎅'
    },

    // Gift Cards
    {
        id: 'gc-100',
        category: 'giftcards',
        name: '₹100 Gift Card',
        price: 100,
        description: 'Official Blaze Mc Store Credit.',
        icon: '🧧'
    },
    {
        id: 'gc-500',
        category: 'giftcards',
        name: '₹500 Gift Card',
        price: 500,
        description: 'Official Blaze Mc Store Credit.',
        icon: '🧧'
    }
];

export const currencies = [
    { code: 'INR', symbol: '₹', rate: 1 },
    { code: 'USD', symbol: '$', rate: 0.012 },
    { code: 'EUR', symbol: '€', rate: 0.011 },
    { code: 'GBP', symbol: '£', rate: 0.0094 },
];
