'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Gallery.module.css';

const Gallery = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const images = [
        {
            src: '/images/gallery/center.jpg',
            alt: 'Our Ayurveda Center',
            category: 'Center',
            span: 'wide',
        },
        {
            src: '/images/treatments/panchakarma.jpg',
            alt: 'Panchakarma Treatment',
            category: 'Treatment',
            span: 'normal',
        },
        {
            src: '/images/gallery/garden.jpg',
            alt: 'Medicinal Herb Garden',
            category: 'Garden',
            span: 'normal',
        },
        {
            src: '/images/gallery/room.jpg',
            alt: 'Accommodation Room',
            category: 'Stay',
            span: 'wide',
        },
        {
            src: '/images/treatments/yoga.jpg',
            alt: 'Yoga Session',
            category: 'Wellness',
            span: 'normal',
        },
        {
            src: '/images/treatments/massage.jpg',
            alt: 'Ayurvedic Massage',
            category: 'Treatment',
            span: 'normal',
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
        <section className={styles.gallery} ref={sectionRef}>
            <div className={styles.container}>
                {/* Header */}
                <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.subtitle}>Experience Our Sanctuary</span>
                    <h2 className={styles.title}>
                        A Glimpse into <span className={styles.highlight}>Swasthi</span>
                    </h2>
                </div>

                {/* Gallery Grid */}
                <div className={styles.grid}>
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className={`${styles.item} ${styles[image.span]} ${isVisible ? styles.visible : ''}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <div className={styles.overlay}>
                                <span className={styles.category}>{image.category}</span>
                                <span className={styles.caption}>{image.alt}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className={`${styles.cta} ${isVisible ? styles.visible : ''}`}>
                    <Link href="/gallery" className={styles.ctaButton}>
                        View Full Gallery
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
