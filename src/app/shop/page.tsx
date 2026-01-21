"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import styles from "./shop.module.css";
import { Filter, ChevronDown } from "lucide-react";

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");

    const [activeCategory, setActiveCategory] = useState("All");
    const categories = ["All", "Menswear", "Womenswear", "Accessories"];

    useEffect(() => {
        if (categoryParam && categories.includes(categoryParam)) {
            setActiveCategory(categoryParam);
        }
    }, [categoryParam]);

    const filteredProducts = activeCategory === "All"
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <main className={styles.shop}>
            <Navbar />

            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>All Collections</h1>
                    <p className={styles.subtitle}>Discover our complete range of premium apparel.</p>
                </div>
            </div>

            <div className="container">
                <div className={styles.toolbar}>
                    <div className={styles.categories}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`${styles.catBtn} ${activeCategory === cat ? styles.active : ""}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className={styles.filters}>
                        <button className={styles.filterBtn}>
                            <Filter size={18} /> Sort By <ChevronDown size={14} />
                        </button>
                    </div>
                </div>

                <div className={styles.grid}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </main>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div>Loading collections...</div>}>
            <ShopContent />
        </Suspense>
    );
}
