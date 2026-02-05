import Image from 'next/image';
import styles from './page.module.css';

export const metadata = {
    title: 'About Us | Swasthi Ayurveda - Our Story & Philosophy',
    description: 'Learn about Swasthi Ayurveda\'s journey, our expert Vaidyas, and our commitment to authentic Ayurvedic healing in Palakkad, Kerala.',
};

export default function AboutPage() {
    const values = [
        {
            icon: '🌿',
            title: 'Authenticity',
            description: 'We practice traditional Kerala Ayurveda passed down through generations, using time-tested methods and herbal formulations.',
        },
        {
            icon: '💚',
            title: 'Personalized Care',
            description: 'Every treatment plan is tailored to your unique constitution (Prakriti), ensuring the most effective path to wellness.',
        },
        {
            icon: '🙏',
            title: 'Holistic Approach',
            description: 'We treat the whole person—body, mind, and spirit—addressing root causes rather than just symptoms.',
        },
        {
            icon: '✨',
            title: 'Natural Healing',
            description: 'Our treatments use pure, organic herbs and oils, allowing your body to heal naturally without side effects.',
        },
    ];

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <span className={styles.subtitle}>Our Story</span>
                    <h1 className={styles.title}>About Swasthi Ayurveda</h1>
                    <p className={styles.description}>
                        A sanctuary of healing rooted in ancient wisdom
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className={styles.story}>
                <div className={styles.container}>
                    <div className={styles.storyGrid}>
                        <div className={styles.storyImage}>
                            <Image
                                src="/images/gallery/center.jpg"
                                alt="Swasthi Ayurveda Center"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className={styles.storyContent}>
                            <span className={styles.sectionSubtitle}>Welcome to Swasthi</span>
                            <h2 className={styles.sectionTitle}>Our Journey of Healing</h2>
                            <p>
                                Swasthi Ayurveda was founded with a vision to bring the profound
                                healing power of authentic Kerala Ayurveda to those seeking natural
                                wellness solutions. Nestled in the peaceful village of Adakkaputhur,
                                Palakkad, our center offers a serene sanctuary where ancient wisdom
                                meets compassionate care.
                            </p>
                            <p>
                                The word &quot;Swasthi&quot; means well-being and auspiciousness in Sanskrit—a
                                blessing for health and happiness. This philosophy guides everything
                                we do, from the treatments we offer to the environment we create.
                            </p>
                            <p>
                                Over the past 5 years, we have helped over 100 guests from around
                                the world find relief from chronic conditions, restore balance to
                                their lives, and discover the transformative power of traditional
                                Ayurvedic healing.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className={styles.philosophy}>
                <div className={styles.container}>
                    <div className={styles.philosophyGrid}>
                        <div className={styles.philosophyContent}>
                            <span className={styles.sectionSubtitle}>Our Philosophy</span>
                            <h2 className={styles.sectionTitle}>Healing Through Balance</h2>
                            <p>
                                Ayurveda teaches that true health comes from balance—balance
                                between the three doshas (Vata, Pitta, Kapha), balance between
                                body and mind, and balance with the natural world around us.
                            </p>
                            <p>
                                At Swasthi Ayurveda, we don&apos;t just treat symptoms; we work to
                                understand the root cause of imbalance in each individual. Through
                                Panchakarma detoxification, specialized therapies, dietary guidance,
                                and lifestyle modifications, we help restore harmony to your system.
                            </p>
                            <p>
                                Our approach combines the deep wisdom of classical Ayurvedic texts
                                with modern understanding, ensuring you receive safe, effective
                                treatment in a comfortable environment.
                            </p>
                        </div>
                        <div className={styles.philosophyImage}>
                            <Image
                                src="/images/gallery/garden.jpg"
                                alt="Medicinal Herb Garden"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={styles.values}>
                <div className={styles.container}>
                    <div className={styles.valuesHeader}>
                        <span className={styles.sectionSubtitle}>What We Believe</span>
                        <h2 className={styles.sectionTitle}>Our Core Values</h2>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map((value, index) => (
                            <div key={index} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{value.icon}</span>
                                <h3 className={styles.valueTitle}>{value.title}</h3>
                                <p className={styles.valueDescription}>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className={styles.team}>
                <div className={styles.container}>
                    <div className={styles.teamHeader}>
                        <span className={styles.sectionSubtitle}>Meet Our Experts</span>
                        <h2 className={styles.sectionTitle}>Our Healing Team</h2>
                    </div>
                    <div className={styles.teamGrid}>
                        <div className={styles.teamMember}>
                            <div className={styles.memberImage}>
                                <Image
                                    src="/images/team/doctor.jpg"
                                    alt="Chief Vaidya"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.memberInfo}>
                                <h3>Chief Vaidya</h3>
                                <span className={styles.memberRole}>Ayurveda Physician</span>
                                <p>
                                    With over 20 years of experience in traditional Ayurvedic
                                    medicine, our Chief Vaidya leads our treatment programs with
                                    deep knowledge and compassionate care.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Facility Section */}
            <section className={styles.facility}>
                <div className={styles.container}>
                    <div className={styles.facilityHeader}>
                        <span className={styles.sectionSubtitle}>Our Environment</span>
                        <h2 className={styles.sectionTitle}>A Sanctuary for Healing</h2>
                        <p className={styles.facilityDescription}>
                            Our center is designed to support your healing journey with
                            comfortable accommodations, traditional treatment rooms, organic
                            gardens, and peaceful surroundings that nurture both body and soul.
                        </p>
                    </div>
                    <div className={styles.facilityGrid}>
                        <div className={styles.facilityItem}>
                            <Image
                                src="/images/gallery/room.jpg"
                                alt="Accommodation"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <span className={styles.facilityLabel}>Comfortable Rooms</span>
                        </div>
                        <div className={styles.facilityItem}>
                            <Image
                                src="/images/treatments/panchakarma.jpg"
                                alt="Treatment Room"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <span className={styles.facilityLabel}>Treatment Rooms</span>
                        </div>
                        <div className={styles.facilityItem}>
                            <Image
                                src="/images/gallery/garden.jpg"
                                alt="Herb Garden"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <span className={styles.facilityLabel}>Herb Garden</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
