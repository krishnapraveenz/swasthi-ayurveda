'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

export default function GalleryPage() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeFilter, setActiveFilter] = useState('all');

    const images = [
        { src: '/images/gallery/center.jpg', alt: 'Ayurveda Center', category: 'center' },
        { src: '/images/treatments/panchakarma.jpg', alt: 'Panchakarma Treatment', category: 'treatments' },
        { src: '/images/gallery/garden.jpg', alt: 'Medicinal Garden', category: 'center' },
        { src: '/images/gallery/room.jpg', alt: 'Guest Accommodation', category: 'stay' },
        { src: '/images/treatments/massage.jpg', alt: 'Abhyanga Massage', category: 'treatments' },
        { src: '/images/treatments/yoga.jpg', alt: 'Yoga & Meditation', category: 'wellness' },
    ];

    const filters = [
        { id: 'all', label: 'All' },
        { id: 'center', label: 'Our Center' },
        { id: 'treatments', label: 'Treatments' },
        { id: 'stay', label: 'Accommodation' },
        { id: 'wellness', label: 'Wellness' },
    ];

    const filteredImages = activeFilter === 'all'
        ? images
        : images.filter(img => img.category === activeFilter);

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <span className={styles.subtitle}>Visual Journey</span>
                    <h1 className={styles.title}>Our Gallery</h1>
                    <p className={styles.description}>
                        Experience the serenity of Swasthi Ayurveda through images
                    </p>
                </div>
            </section>

            {/* Gallery Section */}
            <section className={styles.gallery}>
                <div className={styles.container}>
                    {/* Filters */}
                    <div className={styles.filters}>
                        {filters.map((filter) => (
                            <button
                                key={filter.id}
                                className={`${styles.filterBtn} ${activeFilter === filter.id ? styles.active : ''}`}
                                onClick={() => setActiveFilter(filter.id)}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <div className={styles.grid}>
                        {filteredImages.map((image, index) => (
                            <div
                                key={index}
                                className={styles.item}
                                onClick={() => setSelectedImage(image)}
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className={styles.overlay}>
                                    <span className={styles.caption}>{image.alt}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div className={styles.lightbox} onClick={() => setSelectedImage(null)}>
                    <button className={styles.closeBtn} aria-label="Close">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                    <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        <Image
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            fill
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                    <p className={styles.lightboxCaption}>{selectedImage.alt}</p>
                </div>
            )}
        </div>
    );
}
