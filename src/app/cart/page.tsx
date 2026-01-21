"use client";

import Navbar from "@/components/Navbar";
import styles from "./cart.module.css";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    return (
        <main className={styles.cart}>
            <Navbar />

            <div className="container">
                <h1 className={styles.title}>Your Shopping Bag</h1>

                {cart.length > 0 ? (
                    <div className={styles.grid}>
                        <div className={styles.items}>
                            {cart.map((item) => (
                                <div key={`${item.id}-${item.selectedSize}`} className={styles.cartItem}>
                                    <div className={styles.itemImage}>
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className={styles.itemInfo}>
                                        <div className={styles.itemHeader}>
                                            <div>
                                                <h3>{item.name}</h3>
                                                <p className={styles.itemSize}>Size: {item.selectedSize || "N/A"}</p>
                                            </div>
                                            <button
                                                className={styles.removeBtn}
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                        <p className={styles.itemCategory}>{item.category}</p>
                                        <div className={styles.itemActions}>
                                            <div className={styles.quantity}>
                                                <button onClick={() => updateQuantity(item.id, -1)}><Minus size={16} /></button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)}><Plus size={16} /></button>
                                            </div>
                                            <p className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.summary}>
                            <div className={styles.summaryCard}>
                                <h3>Order Summary</h3>
                                <div className={styles.summaryLine}>
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className={styles.summaryLine}>
                                    <span>Shipping</span>
                                    <span>Calculated at checkout</span>
                                </div>
                                <div className={styles.divider}></div>
                                <div className={`${styles.summaryLine} ${styles.total}`}>
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <Link href="/checkout" className={styles.checkoutBtn}>
                                    Secure Checkout <ArrowRight size={20} />
                                </Link>
                                <Link href="/shop" className={styles.continueLink}>Continue Shopping</Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className={styles.empty}>
                        <p>Your bag is currently empty.</p>
                        <Link href="/shop" className={styles.shopBtn}>Start Shopping</Link>
                    </div>
                )}
            </div>
        </main>
    );
}
