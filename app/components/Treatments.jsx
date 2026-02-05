'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Treatments.module.css';

const Treatments = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const treatments = [
        {
            id: 'panchakarma',
            title: 'Panchakarma',
            description: 'The ultimate detoxification and rejuvenation therapy using five sacred cleansing procedures.',
            image: '/images/treatments/panchakarma.jpg',
            icon: '🧘',
        },
        {
            id: 'abhyanga',
            title: 'Abhyanga Massage',
            description: 'Traditional warm oil massage therapy to nourish tissues, improve circulation, and calm the mind.',
            image: '/images/treatments/massage.jpg',
            icon: '💆',
        },
        {
            id: 'yoga',
            title: 'Yoga & Meditation',
            description: 'Guided sessions to restore mental clarity, reduce stress, and enhance spiritual well-being.',
            image: '/images/treatments/yoga.jpg',
            icon: '🧘‍♀️',
        },
        {
            id: 'stress',
            title: 'Stress Management',
            description: 'Specialized therapies including Shirodhara and Takradhara for mental peace and relaxation.',
            image: '/images/treatments/panchakarma.jpg',
            icon: '🌙',
        },
        {
            id: 'pain',
            title: 'Pain Management',
            description: 'Effective treatments for joint pain, back issues, arthritis, and musculoskeletal disorders.',
            image: '/images/treatments/massage.jpg',
            icon: '🦴',
        },
        {
            id: 'womens-health',
            title: 'Women\'s Health',
            description: 'Specialized care for hormonal balance, fertility, PCOS, and other gynecological conditions.',
            image: '/images/treatments/yoga.jpg',
            icon: '👩‍⚕️',
        },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className={styles.treatments} ref={sectionRef} id="treatments">
            <div className={styles.container}>
                {/* Section Header */}
                <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.subtitle}>Our Healing Specialties</span>
                    <h2 className={styles.title}>
                        Traditional Treatments for <br />
                        <span className={styles.highlight}>Modern Wellness</span>
                    </h2>
                    <p className={styles.description}>
                        Experience the profound healing power of authentic Ayurvedic therapies,
                        carefully curated for your individual constitution and needs.
                    </p>
                </div>

                {/* Treatment Cards Grid */}
                <div className={styles.grid}>
                    {treatments.map((treatment, index) => (
                        <div
                            key={treatment.id}
                            className={`${styles.card} ${isVisible ? styles.visible : ''}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.cardImage}>
                                <Image
                                    src={treatment.image}
                                    alt={treatment.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className={styles.cardOverlay}></div>
                                <span className={styles.cardIcon}>{treatment.icon}</span>
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{treatment.title}</h3>
                                <p className={styles.cardDescription}>{treatment.description}</p>
                                <Link href={`/treatments#${treatment.id}`} className={styles.cardLink}>
                                    Learn More
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className={`${styles.cta} ${isVisible ? styles.visible : ''}`}>
                    <Link href="/treatments" className={styles.ctaButton}>
                        View All Treatments
                    </Link>
                </div>
            </div>

            {/* Decorative elements */}
            <div className={styles.decorLeft}></div>
            <div className={styles.decorRight}></div>
        </section>
    );
};

export default Treatments;
