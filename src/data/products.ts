import type { Product } from '../types';

export const PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Velvet Rose',
        description: 'A rich, deep floral pink with a matte finish. Long-lasting wear without drying.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1619352520578-8fefbfa2f904?q=80&w=735&auto=format&fit=crop',
        category: 'Matte Lipstick',
        shades: [
            { name: 'Velvet Rose', hex: '#B05E5E' },
            { name: 'Deep Berry', hex: '#800020' },
            { name: 'Soft Coral', hex: '#F88379' }
        ],
        isNew: true,
    },
    {
        id: '2',
        name: 'Golden Hour',
        description: 'Shimmering gloss that captures the sunset. Non-sticky formula with vitamin E.',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1662289031969-90227554568b?q=80&w=677&auto=format&fit=crop',
        category: 'Lip Gloss',
        shades: [
            { name: 'Golden Hour', hex: '#FFD700' },
            { name: 'Clear Shimmer', hex: '#F0F0F0' }
        ]
    },
    {
        id: '3',
        name: 'Classic Red',
        description: 'The timeless bold red for every occasion. Highly pigmented satin finish.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1695634504224-e0fee59f6595?q=80&w=1170&auto=format&fit=crop',
        category: 'Satin Lipstick',
        shades: [
            { name: 'Classic Red', hex: '#DC143C' },
            { name: 'Cherry Bomb', hex: '#990000' }
        ],
        isNew: true,
    },
    {
        id: '4',
        name: 'Nude Petal',
        description: 'Soft, understated elegance for daily wear. Creamy texture.',
        price: 13500,
        image: 'https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?q=80&w=687&auto=format&fit=crop',
        category: 'Cream Lipstick',
        shades: [
            { name: 'Nude Petal', hex: '#E6C2B0' },
            { name: 'Mocha', hex: '#9E7E6B' }
        ]
    },
    {
        id: '5',
        name: 'Nightshade',
        description: 'A daring purple for the bold at heart.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1634282321210-98cf8a79ab39?q=80&w=715&auto=format&fit=crop',
        category: 'Matte Lipstick',
        shades: [
            { name: 'Nightshade', hex: '#4B0082' }
        ]
    },
    {
        id: '6',
        name: 'Sugar Pop',
        description: 'Fun, bright pink gloss to light up your smile.',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1631039964511-739ebf45ae56?q=80&w=685&auto=format&fit=crop',
        category: 'Lip Gloss',
        shades: [
            { name: 'Sugar Pop', hex: '#FF69B4' }
        ]
    }
];
