"use client";

import Navbar from "@/components/Navbar";
import styles from "./contact.module.css";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <main className={styles.contact}>
            <Navbar />

            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Contact Us</h1>
                    <p className={styles.subtitle}>Our team is here to assist you with any inquiries.</p>
                </div>
            </div>

            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.info}>
                        <div className={styles.infoItem}>
                            <div className={styles.icon}><MapPin size={24} /></div>
                            <div>
                                <h3>Our Boutique</h3>
                                <p>123 Luxury Avenue, Fashion District<br />Milan, Italy 20121</p>
                            </div>
                        </div>
                        <div className={styles.infoItem}>
                            <div className={styles.icon}><Phone size={24} /></div>
                            <div>
                                <h3>Call Us</h3>
                                <p>+39 02 123 4567<br />Mon-Sat: 10:00 - 19:00</p>
                            </div>
                        </div>
                        <div className={styles.infoItem}>
                            <div className={styles.icon}><Mail size={24} /></div>
                            <div>
                                <h3>Email</h3>
                                <p>concierge@elitecouture.com<br />press@elitecouture.com</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.formSection}>
                        <form className={styles.form}>
                            <div className={styles.row}>
                                <div className={styles.field}>
                                    <label>Full Name</label>
                                    <input type="text" placeholder="John Doe" required />
                                </div>
                                <div className={styles.field}>
                                    <label>Email Address</label>
                                    <input type="email" placeholder="john@example.com" required />
                                </div>
                            </div>
                            <div className={styles.field}>
                                <label>Subject</label>
                                <input type="text" placeholder="Inquiry about..." required />
                            </div>
                            <div className={styles.field}>
                                <label>Message</label>
                                <textarea rows={6} placeholder="How can we help you?" required></textarea>
                            </div>
                            <button type="submit" className={styles.submitBtn}>
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
