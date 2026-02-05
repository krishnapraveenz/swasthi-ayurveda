'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './About.module.css';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const stats = [
        { number: 5, suffix: '+', label: 'Years Experience' },
        { number: 100, suffix: '+', label: 'Patients Healed' },
        { number: 15, suffix: '+', label: 'Treatments' },
        { number: 10, suffix: '+', label: 'Expert Staff' },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className={styles.about} ref={sectionRef}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Image Column */}
                    <div className={`${styles.imageColumn} ${isVisible ? styles.visible : ''}`}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src="/images/team/doctor.jpg"
                                alt="Our Expert Vaidya"
                                fill
                                style={{ objectFit: 'cover' }}
                                className={styles.mainImage}
                            />
                        </div>
                        <div className={styles.experienceBadge}>
                            <span className={styles.badgeNumber}>5+</span>
                            <span className={styles.badgeText}>Years of<br />Excellence</span>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className={`${styles.contentColumn} ${isVisible ? styles.visible : ''}`}>
                        <div className={styles.sectionTitle}>
                            <span className={styles.subtitle}>Welcome to Swasthi Ayurveda</span>
                            <h2 className={styles.heading}>
                                Your Journey to<br />
                                <span className={styles.highlight}>Holistic Healing</span>
                            </h2>
                        </div>

                        <p className={styles.description}>
                            Nestled in the peaceful village of Adakkaputhur, Palakkad, Kerala,
                            Swasthi Ayurveda offers a serene sanctuary dedicated to holistic
                            healing and rejuvenation. We embrace the profound principles of
                            Ayurveda, providing treatments designed to harmonize body, mind,
                            and spirit.
                        </p>

                        <p className={styles.description}>
                            Our center combines traditional Kerala Ayurvedic wisdom with modern
                            understanding, ensuring you receive the most authentic and effective
                            treatments for your wellness journey.
                        </p>

                        <ul className={styles.features}>
                            <li className={styles.featureItem}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Authentic Panchakarma Treatments</span>
                            </li>
                            <li className={styles.featureItem}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Expert Ayurvedic Physicians (Vaidyas)</span>
                            </li>
                            <li className={styles.featureItem}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Personalized Treatment Plans</span>
                            </li>
                            <li className={styles.featureItem}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Organic Ayurvedic Medicines</span>
                            </li>
                        </ul>

                        <Link href="/about" className={styles.ctaButton}>
                            Learn Our Story
                            <svg className={styles.ctaIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Stats Section */}
                <div className={`${styles.stats} ${isVisible ? styles.visible : ''}`}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statItem}>
                            <span className={styles.statNumber}>
                                {isVisible ? stat.number : 0}{stat.suffix}
                            </span>
                            <span className={styles.statLabel}>{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative mandala */}
            <div className={styles.mandala}></div>
        </section>
    );
};

export default About;
