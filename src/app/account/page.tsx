"use client";

import Navbar from "@/components/Navbar";
import styles from "./account.module.css";
import { User, Package, MapPin, Settings, LogOut, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState("profile");

    const orders = [
        { id: "EL-82736", date: "Jan 15, 2026", total: 363.00, status: "Delivered" },
        { id: "EL-81204", date: "Dec 20, 2025", total: 129.00, status: "Delivered" }
    ];

    return (
        <main className={styles.account}>
            <Navbar />

            <div className="container">
                <header className={styles.header}>
                    <h1>My Account</h1>
                    <p>Welcome back, John Doe</p>
                </header>

                <div className={styles.layout}>
                    <aside className={styles.sidebar}>
                        <button
                            className={`${styles.navItem} ${activeTab === "profile" ? styles.active : ""}`}
                            onClick={() => setActiveTab("profile")}
                        >
                            <User size={20} /> Profile
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === "orders" ? styles.active : ""}`}
                            onClick={() => setActiveTab("orders")}
                        >
                            <Package size={20} /> Orders
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === "address" ? styles.active : ""}`}
                            onClick={() => setActiveTab("address")}
                        >
                            <MapPin size={20} /> Addresses
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === "settings" ? styles.active : ""}`}
                            onClick={() => setActiveTab("settings")}
                        >
                            <Settings size={20} /> Settings
                        </button>
                        <div className={styles.divider}></div>
                        <button className={styles.logoutBtn}>
                            <LogOut size={20} /> Sign Out
                        </button>
                    </aside>

                    <section className={styles.content}>
                        {activeTab === "profile" && (
                            <div className={styles.section}>
                                <h2>Profile Details</h2>
                                <div className={styles.card}>
                                    <div className={styles.infoRow}>
                                        <label>Full Name</label>
                                        <p>John Doe</p>
                                    </div>
                                    <div className={styles.infoRow}>
                                        <label>Email Address</label>
                                        <p>john.doe@example.com</p>
                                    </div>
                                    <div className={styles.infoRow}>
                                        <label>Phone Number</label>
                                        <p>+39 02 123 4567</p>
                                    </div>
                                    <button className={styles.editBtn}>Edit Profile</button>
                                </div>
                            </div>
                        )}

                        {activeTab === "orders" && (
                            <div className={styles.section}>
                                <h2>Order History</h2>
                                <div className={styles.orderList}>
                                    {orders.map(order => (
                                        <div key={order.id} className={styles.orderCard}>
                                            <div className={styles.orderHeader}>
                                                <div>
                                                    <p className={styles.orderId}>Order #{order.id}</p>
                                                    <p className={styles.orderDate}>{order.date}</p>
                                                </div>
                                                <span className={styles.statusBadge}>{order.status}</span>
                                            </div>
                                            <div className={styles.orderFooter}>
                                                <p>Total: <strong>${order.total.toFixed(2)}</strong></p>
                                                <button className={styles.detailsBtn}>View Details <ChevronRight size={16} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === "address" && (
                            <div className={styles.section}>
                                <h2>Shipping Addresses</h2>
                                <div className={styles.card}>
                                    <div className={styles.addressHeader}>
                                        <h3>Primary Address</h3>
                                        <span className={styles.defaultLabel}>Default</span>
                                    </div>
                                    <p>John Doe</p>
                                    <p>123 Luxury Ave</p>
                                    <p>Milan, 20121</p>
                                    <p>Italy</p>
                                    <div className={styles.addressActions}>
                                        <button className={styles.textLink}>Edit</button>
                                        <button className={styles.textLink}>Remove</button>
                                    </div>
                                </div>
                                <button className={styles.addBtn}>+ Add New Address</button>
                            </div>
                        )}

                        {activeTab === "settings" && (
                            <div className={styles.section}>
                                <h2>Account Settings</h2>
                                <div className={styles.card}>
                                    <div className={styles.settingRow}>
                                        <div>
                                            <h3>Email Notifications</h3>
                                            <p>Receive updates about new collections and sales.</p>
                                        </div>
                                        <input type="checkbox" defaultChecked />
                                    </div>
                                    <div className={styles.divider}></div>
                                    <div className={styles.settingRow}>
                                        <div>
                                            <h3>Newsletter</h3>
                                            <p>Subscribe to our weekly elite style guide.</p>
                                        </div>
                                        <input type="checkbox" defaultChecked />
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}
