'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './Testimonials.module.css';

const Testimonials = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const testimonials = [
        {
            name: 'Sarah Mitchell',
            location: 'London, UK',
            image: '/images/team/doctor.jpg',
            rating: 5,
            text: 'My experience at Swasthi Ayurveda was truly transformative. The Panchakarma treatment helped me recover from years of chronic fatigue. The doctors are incredibly knowledgeable, and the serene environment made healing feel natural and complete.',
        },
        {
            name: 'Rajesh Sharma',
            location: 'Mumbai, India',
            image: '/images/team/doctor.jpg',
            rating: 5,
            text: 'After struggling with joint pain for years, I found genuine relief here. The personalized treatment plan and warm, caring staff made all the difference. I highly recommend Swasthi Ayurveda to anyone seeking authentic healing.',
        },
        {
            name: 'Anna Weber',
            location: 'Berlin, Germany',
            image: '/images/team/doctor.jpg',
            rating: 5,
            text: 'A beautiful sanctuary where Ayurveda is practiced authentically. The doctors and therapists took excellent care of me throughout my 3-week stay. The combination of treatments, yoga, and Ayurvedic cuisine was perfect for rejuvenation.',
        },
        {
            name: 'Michael Chen',
            location: 'Singapore',
            image: '/images/team/doctor.jpg',
            rating: 5,
            text: 'I was impressed by their personalized approach to treatment. The stress management program helped me find balance in my hectic life. The peaceful atmosphere and expert guidance made this a truly healing experience.',
        },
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

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % testimonials.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className={styles.testimonials} ref={sectionRef}>
            <div className={styles.container}>
                {/* Header */}
                <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.subtitle}>Healing Stories</span>
                    <h2 className={styles.title}>
                        What Our <span className={styles.highlight}>Guests Say</span>
                    </h2>
                </div>

                {/* Testimonial Slider */}
                <div className={`${styles.slider} ${isVisible ? styles.visible : ''}`}>
                    <button className={styles.navButton} onClick={prevSlide} aria-label="Previous">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>

                    <div className={styles.slideContainer}>
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                            >
                                <div className={styles.quoteIcon}>❝</div>
                                <p className={styles.quote}>{testimonial.text}</p>

                                <div className={styles.rating}>
                                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                                        <span key={i} className={styles.star}>★</span>
                                    ))}
                                </div>

                                <div className={styles.author}>
                                    <div className={styles.authorImage}>
                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            width={60}
                                            height={60}
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className={styles.authorInfo}>
                                        <span className={styles.authorName}>{testimonial.name}</span>
                                        <span className={styles.authorLocation}>{testimonial.location}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className={styles.navButton} onClick={nextSlide} aria-label="Next">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                    </button>
                </div>

                {/* Dots */}
                <div className={styles.dots}>
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* Decorative elements */}
            <div className={styles.decorLeft}>🍃</div>
            <div className={styles.decorRight}>🌿</div>
        </section>
    );
};

export default Testimonials;
