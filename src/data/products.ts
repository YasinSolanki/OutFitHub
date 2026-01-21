export interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    description?: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Classic Beige Linen Shirt",
        price: 89.00,
        image: "/images/shirt.png",
        category: "Menswear",
        description: "Experience breathable luxury with our signature linen shirt. Perfect for summer days and elegant evenings."
    },
    {
        id: 2,
        name: "Emerald Silk Evening Dress",
        price: 249.00,
        image: "/images/hero.png",
        category: "Womenswear",
        description: "Flowing silk meets impeccable tailoring. This emerald masterpiece is designed to turn heads at any gala."
    },
    {
        id: 3,
        name: "Minimalist Leather Totebag",
        price: 159.00,
        image: "/images/shirt.png",
        category: "Accessories",
        description: "Handcrafted from Italian leather, this tote combines functionality with timeless minimalist design."
    },
    {
        id: 4,
        name: "Tailored Wool Trousers",
        price: 129.00,
        image: "/images/hero.png",
        category: "Menswear",
        description: "Woven from the finest Merino wool, these trousers offer a perfect drape and unmatched comfort."
    },
    {
        id: 5,
        name: "Midnight Navy Slim Suit",
        price: 599.00,
        image: "/images/suit.png",
        category: "Menswear",
        description: "A modern take on the classic navy suit. Sharp, slim-fit, and crafted for the modern professional."
    },
    {
        id: 6,
        name: "Artisanal Silk Scarf",
        price: 75.00,
        image: "/images/scarf.png",
        category: "Accessories",
        description: "Each scarf is a work of art, featuring hand-drawn patterns and hand-rolled edges."
    }
];
