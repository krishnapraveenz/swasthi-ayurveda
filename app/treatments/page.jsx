import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: 'Ayurvedic Treatments | Swasthi Ayurveda - Panchakarma & More',
    description: 'Explore our range of authentic Ayurvedic treatments including Panchakarma, Abhyanga, stress management, pain relief, and women\'s health programs at Swasthi Ayurveda.',
};

export default function TreatmentsPage() {
    const treatments = [
        {
            id: 'panchakarma',
            title: 'Panchakarma',
            subtitle: 'The Ultimate Detoxification',
            description: 'Panchakarma is Ayurveda\'s premier detoxification and rejuvenation program. This comprehensive treatment involves five sacred cleansing procedures that eliminate accumulated toxins (Ama) from the body, restore balance to the doshas, and rejuvenate tissues.',
            benefits: [
                'Complete body detoxification',
                'Improved digestion and metabolism',
                'Enhanced immunity',
                'Mental clarity and peace',
                'Rejuvenated skin and tissues',
                'Prevention of chronic diseases',
            ],
            duration: '7-21 days',
            image: '/images/treatments/panchakarma.jpg',
        },
        {
            id: 'abhyanga',
            title: 'Abhyanga Massage',
            subtitle: 'Therapeutic Oil Massage',
            description: 'Abhyanga is a traditional full-body massage using warm medicinal oils selected according to your dosha type. This deeply nourishing treatment penetrates the tissues, improves circulation, calms the nervous system, and promotes overall well-being.',
            benefits: [
                'Deep relaxation',
                'Improved circulation',
                'Nourished skin and tissues',
                'Reduced joint stiffness',
                'Better sleep quality',
                'Stress relief',
            ],
            duration: '60-90 minutes',
            image: '/images/treatments/massage.jpg',
        },
        {
            id: 'shirodhara',
            title: 'Shirodhara',
            subtitle: 'Third Eye Therapy',
            description: 'Shirodhara involves a continuous stream of warm medicated oil poured gently onto the forehead (third eye region). This profoundly relaxing treatment calms the mind, relieves stress and anxiety, and is particularly effective for neurological conditions.',
            benefits: [
                'Deep mental relaxation',
                'Reduced anxiety and stress',
                'Relief from insomnia',
                'Improved concentration',
                'Treatment for migraines',
                'Emotional balance',
            ],
            duration: '45-60 minutes',
            image: '/images/treatments/panchakarma.jpg',
        },
        {
            id: 'stress',
            title: 'Stress Management',
            subtitle: 'Restore Mental Peace',
            description: 'Our stress management program combines specialized therapies like Shirodhara, Takradhara, and Nasya with yoga, meditation, and lifestyle counseling. This holistic approach addresses the root causes of stress and anxiety.',
            benefits: [
                'Reduced anxiety and depression',
                'Better emotional regulation',
                'Improved sleep patterns',
                'Enhanced mental clarity',
                'Balanced hormones',
                'Sustainable stress resilience',
            ],
            duration: '7-14 days',
            image: '/images/treatments/yoga.jpg',
        },
        {
            id: 'pain',
            title: 'Pain Management',
            subtitle: 'Natural Relief from Chronic Pain',
            description: 'Our pain management treatments address joint pain, back pain, arthritis, sciatica, and other musculoskeletal conditions through specialized therapies like Kati Basti, Greeva Basti, and Pizhichil, combined with internal medications.',
            benefits: [
                'Reduced inflammation',
                'Improved joint mobility',
                'Strengthened muscles',
                'Long-lasting pain relief',
                'Avoid surgery in many cases',
                'Addressed root cause',
            ],
            duration: '14-21 days',
            image: '/images/treatments/massage.jpg',
        },
        {
            id: 'womens-health',
            title: 'Women\'s Health',
            subtitle: 'Specialized Care for Women',
            description: 'Our women\'s health program addresses conditions like PCOS, infertility, menstrual disorders, and menopausal symptoms through specialized Ayurvedic treatments, dietary modifications, and herbal medications tailored for female health.',
            benefits: [
                'Hormonal balance',
                'Regulated menstrual cycle',
                'Improved fertility',
                'PCOS management',
                'Menopause support',
                'Enhanced overall well-being',
            ],
            duration: '14-28 days',
            image: '/images/treatments/yoga.jpg',
        },
    ];

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <span className={styles.subtitle}>Our Healing Specialties</span>
                    <h1 className={styles.title}>Ayurvedic Treatments</h1>
                    <p className={styles.description}>
                        Authentic therapies for holistic healing and lasting wellness
                    </p>
                </div>
            </section>

            {/* Treatments List */}
            <section className={styles.treatments}>
                <div className={styles.container}>
                    {treatments.map((treatment, index) => (
                        <div
                            key={treatment.id}
                            id={treatment.id}
                            className={`${styles.treatmentCard} ${index % 2 === 1 ? styles.reversed : ''}`}
                        >
                            <div className={styles.treatmentImage}>
                                <Image
                                    src={treatment.image}
                                    alt={treatment.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.treatmentContent}>
                                <span className={styles.treatmentSubtitle}>{treatment.subtitle}</span>
                                <h2 className={styles.treatmentTitle}>{treatment.title}</h2>
                                <p className={styles.treatmentDescription}>{treatment.description}</p>

                                <div className={styles.treatmentDuration}>
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    Duration: {treatment.duration}
                                </div>

                                <div className={styles.benefits}>
                                    <h4>Key Benefits:</h4>
                                    <ul>
                                        {treatment.benefits.map((benefit, i) => (
                                            <li key={i}>
                                                <span className={styles.checkIcon}>✓</span>
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link href="/contact#booking" className={styles.ctaButton}>
                                    Book This Treatment
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <div className={styles.ctaContent}>
                        <h2>Not Sure Which Treatment is Right for You?</h2>
                        <p>
                            Book a free consultation with our Vaidyas to discuss your health
                            concerns and receive personalized treatment recommendations.
                        </p>
                        <Link href="/contact#booking" className={styles.ctaPrimary}>
                            Schedule Free Consultation
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
