"use client";

import Navbar from "@/components/Navbar";
import styles from "./about.module.css";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <main className={styles.about}>
            <Navbar />

            <section className={styles.hero}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.title}
                    >
                        Crafting <span>Timeless</span> Elegance
                    </motion.h1>
                    <p className={styles.subtitle}>Our story is one of passion, precision, and craftsmanship.</p>
                </div>
            </section>

            <section className="section container">
                <div className={styles.contentGrid}>
                    <div className={styles.text}>
                        <h2>Our Heritage</h2>
                        <p>
                            Founded in 2026, Elite Couture was born from a simple desire: to create clothing that transcends trends.
                            We believe that true luxury is not about being noticed, but about being remembered.
                        </p>
                        <p>
                            Every piece in our collection is a testament to our dedication to quality. From the initial sketch to the
                            final stitch, our artisans pour their heart into every detail.
                        </p>
                    </div>
                    <div className={styles.imageBlock}>
                        <img src="/images/hero.png" alt="Our Studio" />
                    </div>
                </div>
            </section>

            <section className={styles.values}>
                <div className="container">
                    <div className={styles.valuesGrid}>
                        <div className={styles.valueCard}>
                            <h3>Sustainability</h3>
                            <p>We use eco-friendly materials and ethical manufacturing processes to ensure a better future.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <h3>Quality</h3>
                            <p>Uncompromising standards in every fabric and finish we choose.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <h3>Design</h3>
                            <p>Minimalist aesthetics combined with functional elegance for the modern individual.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
