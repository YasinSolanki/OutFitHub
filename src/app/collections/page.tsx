"use client";

import Navbar from "@/components/Navbar";
import styles from "./collections.module.css";
import { motion } from "framer-motion";
import Link from "next/link";

const collectionItems = [
    {
        title: "Artisanal Summer",
        description: "Light fabrics for the warm season.",
        image: "/images/hero.png",
        link: "/shop?category=Womenswear"
    },
    {
        title: "Urban Minimalist",
        description: "Sleek lines for the modern city life.",
        image: "/images/suit.png",
        link: "/shop?category=Menswear"
    },
    {
        title: "Heritage Collection",
        description: "Honoring the classics with a modern twist.",
        image: "/images/shirt.png",
        link: "/shop"
    }
];

export default function CollectionsPage() {
    return (
        <main className={styles.collections}>
            <Navbar />

            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Seasonal <span>Collections</span></h1>
                    <p className={styles.subtitle}>Curated looks for every chapter of your life.</p>
                </div>
            </div>

            <div className="container">
                <div className={styles.grid}>
                    {collectionItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className={styles.collectionCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className={styles.imageBox}>
                                <img src={item.image} alt={item.title} />
                                <div className={styles.overlay}>
                                    <Link href={item.link} className={styles.viewBtn}>Explore Lookbook</Link>
                                </div>
                            </div>
                            <div className={styles.details}>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
