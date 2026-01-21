"use client";

import { use, useState } from "react";
import Navbar from "@/components/Navbar";
import { products } from "@/data/products";
import styles from "./product.module.css";
import { ShoppingBag, Heart, Share2, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { notFound } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const id = parseInt(resolvedParams.id);
    const product = products.find(p => p.id === id);

    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [isAdded, setIsAdded] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const { addToCart } = useCart();

    if (!product) {
        return notFound();
    }

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert("Please select a size first.");
            return;
        }

        addToCart(product, selectedSize);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <main className={styles.detail}>
            <Navbar />

            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.gallery}>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={styles.mainImage}
                        >
                            <img src={product.image} alt={product.name} />
                        </motion.div>
                    </div>

                    <div className={styles.content}>
                        <span className={styles.category}>{product.category}</span>
                        <h1 className={styles.name}>{product.name}</h1>
                        <p className={styles.price}>${product.price.toFixed(2)}</p>

                        <div className={styles.description}>
                            <p>{product.description}</p>
                        </div>

                        <div className={styles.options}>
                            <div className={styles.option}>
                                <label>Select Size</label>
                                <div className={styles.sizes}>
                                    {["XS", "S", "M", "L", "XL"].map(size => (
                                        <button
                                            key={size}
                                            className={`${styles.sizeBtn} ${selectedSize === size ? styles.active : ""}`}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <button
                                className={`${styles.addBtn} ${isAdded ? styles.added : ""}`}
                                onClick={handleAddToCart}
                                disabled={isAdded}
                            >
                                {isAdded ? "Added to Bag" : <><ShoppingBag size={20} /> Add to Bag</>}
                            </button>
                            <button
                                className={`${styles.wishBtn} ${isLiked ? styles.liked : ""}`}
                                onClick={() => setIsLiked(!isLiked)}
                            >
                                <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                            </button>
                        </div>


                        <div className={styles.features}>
                            <div className={styles.feature}>
                                <Truck size={20} />
                                <span>Complimentary Express Shipping</span>
                            </div>
                            <div className={styles.feature}>
                                <RotateCcw size={20} />
                                <span>30-Day Effortless Returns</span>
                            </div>
                            <div className={styles.feature}>
                                <ShieldCheck size={20} />
                                <span>Authentic Premium Quality</span>
                            </div>
                        </div>

                        <div className={styles.meta}>
                            <button className={styles.shareBtn}>
                                <Share2 size={18} /> Share product
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
