import type { Product } from '../types';

export const PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Velvet Rose',
        description: 'A rich, deep floral pink with a matte finish. Long-lasting wear without drying.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062dc?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1625093742435-09c6920b7576?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1542452255191-c85fe1c36b5e?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1571781535014-53bd4418b6ec?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1617395085375-7b643a08d234?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1627961226068-d083112bd78c?auto=format&fit=crop&q=80&w=800',
        category: 'Lip Gloss',
        shades: [
            { name: 'Sugar Pop', hex: '#FF69B4' }
        ]
    }
];
