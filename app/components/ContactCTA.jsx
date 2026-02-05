'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './ContactCTA.module.css';

const ContactCTA = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className={styles.cta} ref={sectionRef}>
            <div className={styles.background}></div>

            <div className={styles.container}>
                <div className={`${styles.content} ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.subtitle}>Begin Your Healing Journey</span>
                    <h2 className={styles.title}>
                        Ready to Transform <br />Your Well-being?
                    </h2>
                    <p className={styles.description}>
                        Book a consultation with our expert Vaidyas and discover the perfect
                        treatment plan tailored to your unique constitution and health goals.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/contact#booking" className={styles.btnPrimary}>
                            Schedule Free Consultation
                        </Link>
                        <span className={styles.divider}>or</span>
                        <div className={styles.contactInfo}>
                            <a href="tel:+919876543210" className={styles.phone}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                +91 98765 43210
                            </a>
                            <a href="mailto:info@swasthiayurveda.com" className={styles.email}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                info@swasthiayurveda.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative elements */}
            <div className={styles.decorLeft}>✦</div>
            <div className={styles.decorRight}>✦</div>
        </section>
    );
};

export default ContactCTA;
