import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import styles from "./page.module.css";

const featuredProducts = [
  {
    id: 1,
    name: "Classic Beige Linen Shirt",
    price: 89.00,
    image: "/images/shirt.png",
    category: "Menswear"
  },
  {
    id: 2,
    name: "Emerald Silk Evening Dress",
    price: 249.00,
    image: "/images/hero.png", // Reusing hero image for now
    category: "Womenswear"
  },
  {
    id: 3,
    name: "Minimalist Leather Totebag",
    price: 159.00,
    image: "/images/shirt.png",
    category: "Accessories"
  },
  {
    id: 4,
    name: "Tailored Wool Trousers",
    price: 129.00,
    image: "/images/hero.png",
    category: "Menswear"
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <Hero />

      <section className="section container">
        <div className={styles.sectionHeader}>
          <span className={styles.subtitle}>Curated Selection</span>
          <h2 className={styles.sectionTitle}>Featured <span>Products</span></h2>
          <div className={styles.divider}></div>
        </div>

        <div className={styles.productGrid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      <section className={styles.newsletter}>
        <div className="container">
          <div className={styles.newsletterContent}>
            <h2>Join the OutFitHub Club</h2>
            <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className={styles.subscribeForm}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.footerInfo}>
              <div className={styles.footerLogo}>OutFit<span>Hub</span></div>
              <p>Premium fashion for the modern individual.</p>
            </div>
            <div className={styles.footerLinks}>
              <h4>Shop</h4>
              <nav>
                <a href="#">New Arrivals</a>
                <a href="#">Best Sellers</a>
                <a href="#">Men's Collection</a>
                <a href="#">Women's Collection</a>
              </nav>
            </div>
            <div className={styles.footerLinks}>
              <h4>Support</h4>
              <nav>
                <a href="#">Contact Us</a>
                <a href="#">Shipping & Returns</a>
                <a href="#">Size Guide</a>
                <a href="#">FAQ</a>
              </nav>
            </div>
            <div className={styles.footerLinks}>
              <h4>Follow Us</h4>
              <nav>
                <a href="#">Instagram</a>
                <a href="#">Pinterest</a>
                <a href="#">Twitter</a>
              </nav>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2026 OutFitHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
