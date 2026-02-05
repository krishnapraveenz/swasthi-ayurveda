import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.backgroundImage}>
                <Image
                    src="/hero-bg.jpg"
                    alt="Serene Kerala landscape"
                    fill
                    priority
                    quality={90}
                    style={{ objectFit: 'cover' }}
                />
                <div className={styles.overlay}></div>
            </div>

            <div className={styles.content}>
                <div className={styles.decorTop}>✦</div>

                <span className={styles.subtitle}>Welcome to Swasthi Ayurveda</span>

                <h1 className={styles.title}>
                    Discover Your Path to<br />
                    <span className={styles.highlight}>Holistic Wellness</span>
                </h1>

                <p className={styles.description}>
                    Experience authentic Ayurvedic healing in the serene embrace of Kerala.
                    Our expert Vaidyas guide you on a transformative journey to balance
                    body, mind, and spirit.
                </p>

                <div className={styles.cta}>
                    <Link href="/contact#booking" className={styles.btnPrimary}>
                        Book Consultation
                    </Link>
                    <Link href="/treatments" className={styles.btnSecondary}>
                        Explore Treatments
                    </Link>
                </div>

                <div className={styles.scrollIndicator}>
                    <span>Scroll to discover</span>
                    <div className={styles.scrollLine}>
                        <div className={styles.scrollDot}></div>
                    </div>
                </div>
            </div>

            {/* Floating decorative elements */}
            <div className={styles.floatingLeaf1}>🍃</div>
            <div className={styles.floatingLeaf2}>🌿</div>
        </section>
    );
};

export default Hero;
