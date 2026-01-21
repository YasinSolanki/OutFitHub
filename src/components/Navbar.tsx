"use client";

import Link from "next/link";
import { ShoppingBag, User, Search, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.left}>
          <button className={styles.menuButton} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className={styles.logo}>
            <Link href="/">OutFit<span>Hub</span></Link>
          </div>
        </div>

        <div className={styles.right}>
          <div className={`${styles.links} ${isOpen ? styles.open : ""}`}>
            <Link href="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
            <Link href="/collections" onClick={() => setIsOpen(false)}>Collections</Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>

          <div className={styles.icons}>
            <button className={styles.iconButton}><Search size={22} /></button>
            <Link href="/account" className={styles.iconButton}><User size={22} /></Link>
            <Link href="/cart" className={styles.cartButton}>
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
