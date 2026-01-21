"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className={styles.info}
                >
                    <span className={styles.subheader}>New Arrival 2026</span>
                    <h1 className={styles.title}>Define Your <span>Elegance</span></h1>
                    <p className={styles.description}>
                        Experience the pinnacle of luxury fashion with our curated 2024 collection.
                        Crafted for those who appreciate the finer things in life.
                    </p>
                    <div className={styles.actions}>
                        <Link href="/shop" className={styles.primaryBtn}>Shop Collection</Link>
                        <Link href="/about" className={styles.secondaryBtn}>Our Story</Link>
                    </div>
                </motion.div>
            </div>

            <div className={styles.imageContainer}>
                {/* I'll use the generated hero image here. 
              Since I can't guarantee the path in the code without knowing exact relative path, 
              I'll assume it's in public folder or I'll use a placeholder if I haven't moved it.
              Actually I'll try to find the image I generated.
          */}
            </div>
        </section>
    );
}
