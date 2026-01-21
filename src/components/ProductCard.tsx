"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Heart } from "lucide-react";
import styles from "./ProductCard.module.css";
import Link from "next/link";

interface ProductProps {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
}

import { useState } from "react";

export default function ProductCard({ id, name, price, image, category }: ProductProps) {
    const [isLiked, setIsLiked] = useState(false);

    const handleLike = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsLiked(!isLiked);
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        // Just for visual effect in this simplified card
        alert("Added to bag!");
    };

    return (
        <Link href={`/shop/${id}`} className={styles.linkWrapper}>
            <motion.div
                className={styles.card}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
            >
                <div className={styles.imageContainer}>
                    <div className={styles.badge}>New</div>
                    <img src={image} alt={name} className={styles.image} />
                    <div className={styles.actions}>
                        <button
                            className={`${styles.actionBtn} ${isLiked ? styles.liked : ""}`}
                            onClick={handleLike}
                        >
                            <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                        </button>
                        <button className={styles.actionBtn} onClick={handleAddToCart}><ShoppingBag size={20} /></button>
                    </div>
                </div>
                <div className={styles.details}>
                    <span className={styles.category}>{category}</span>
                    <h3 className={styles.name}>{name}</h3>
                    <p className={styles.price}>${price.toFixed(2)}</p>
                </div>
            </motion.div>
        </Link>
    );
}

