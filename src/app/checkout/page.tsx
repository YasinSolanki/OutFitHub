"use client";

import Navbar from "@/components/Navbar";
import styles from "./checkout.module.css";
import { products } from "@/data/products";
import { Lock, ChevronLeft, CreditCard, Truck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CheckoutPage() {
    const cartItems = [products[0], products[1]]; // Mock cart items
    const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success

    const subtotal = 338.00;
    const shipping = 25.00;
    const total = subtotal + shipping;

    if (step === 3) {
        return (
            <main className={styles.success}>
                <Navbar />
                <div className="container">
                    <div className={styles.successContent}>
                        <CheckCircle2 size={80} className={styles.successIcon} />
                        <h1>Order Confirmed</h1>
                        <p>Thank you for your purchase. Your order #EL-82736 is being prepared for shipment.</p>
                        <Link href="/shop" className={styles.primaryBtn}>Continue Shopping</Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.checkout}>
            <Navbar />

            <div className="container">
                <div className={styles.header}>
                    <Link href="/cart" className={styles.backLink}>
                        <ChevronLeft size={20} /> Back to Bag
                    </Link>
                    <h1 className={styles.title}>Secure Checkout</h1>
                    <div className={styles.secureBadge}>
                        <Lock size={14} /> SSL Encrypted
                    </div>
                </div>

                <div className={styles.grid}>
                    <div className={styles.main}>
                        <div className={styles.steps}>
                            <div className={`${styles.step} ${step >= 1 ? styles.active : ""}`}>
                                <span>1</span> Shipping
                            </div>
                            <div className={styles.stepDivider}></div>
                            <div className={`${styles.step} ${step >= 2 ? styles.active : ""}`}>
                                <span>2</span> Payment
                            </div>
                        </div>

                        {step === 1 ? (
                            <section className={styles.section}>
                                <h2>Shipping Address</h2>
                                <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                                    <div className={styles.row}>
                                        <div className={styles.field}>
                                            <label>First Name</label>
                                            <input type="text" placeholder="John" required />
                                        </div>
                                        <div className={styles.field}>
                                            <label>Last Name</label>
                                            <input type="text" placeholder="Doe" required />
                                        </div>
                                    </div>
                                    <div className={styles.field}>
                                        <label>Street Address</label>
                                        <input type="text" placeholder="123 Luxury Ave" required />
                                    </div>
                                    <div className={styles.row}>
                                        <div className={styles.field}>
                                            <label>City</label>
                                            <input type="text" placeholder="Milan" required />
                                        </div>
                                        <div className={styles.field}>
                                            <label>Postal Code</label>
                                            <input type="text" placeholder="20121" required />
                                        </div>
                                    </div>
                                    <div className={styles.field}>
                                        <label>Email Address</label>
                                        <input type="email" placeholder="john@example.com" required />
                                    </div>
                                    <button type="submit" className={styles.nextBtn}>
                                        Continue to Payment
                                    </button>
                                </form>
                            </section>
                        ) : (
                            <section className={styles.section}>
                                <h2>Payment Method</h2>
                                <div className={styles.paymentSelector}>
                                    <div className={`${styles.paymentOption} ${styles.selected}`}>
                                        <CreditCard size={24} />
                                        <span>Credit Card</span>
                                    </div>
                                </div>
                                <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                                    <div className={styles.field}>
                                        <label>Card Number</label>
                                        <input type="text" placeholder="0000 0000 0000 0000" required />
                                    </div>
                                    <div className={styles.row}>
                                        <div className={styles.field}>
                                            <label>Expiry Date</label>
                                            <input type="text" placeholder="MM/YY" required />
                                        </div>
                                        <div className={styles.field}>
                                            <label>CVV</label>
                                            <input type="password" placeholder="***" required />
                                        </div>
                                    </div>
                                    <button type="submit" className={styles.nextBtn}>
                                        Place Order - ${total.toFixed(2)}
                                    </button>
                                    <button type="button" onClick={() => setStep(1)} className={styles.prevBtn}>
                                        Back to Shipping
                                    </button>
                                </form>
                            </section>
                        )}
                    </div>

                    <aside className={styles.sidebar}>
                        <div className={styles.orderSummary}>
                            <h3>Order Summary</h3>
                            <div className={styles.sumItems}>
                                {cartItems.map(item => (
                                    <div key={item.id} className={styles.sumItem}>
                                        <img src={item.image} alt={item.name} />
                                        <div className={styles.sumItemDetails}>
                                            <p className={styles.sumItemName}>{item.name}</p>
                                            <p className={styles.sumItemPrice}>${item.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.divider}></div>
                            <div className={styles.sumLine}>
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className={styles.sumLine}>
                                <span>Express Shipping</span>
                                <span>${shipping.toFixed(2)}</span>
                            </div>
                            <div className={styles.divider}></div>
                            <div className={`${styles.sumLine} ${styles.total}`}>
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className={styles.trustFooter}>
                                <div className={styles.trustItem}>
                                    <Truck size={16} /> Fast Worldwide Delivery
                                </div>
                                <div className={styles.trustItem}>
                                    <Lock size={16} /> Secure Payment Processing
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
