import React from "react";
import styles from "./NewsSection.module.css";
import Image from 'next/image';

const newsData = [
  {
    image: "/galeri/image15.png",
    title: "SMK Telkom Malang Makes Indonesia's Name Shine at International Event",
    location: "Korea",
    date: "15 August 2025",
    description:
      "The city's delegation successfully won First Place or Gold Medal in the National Standardization Organization (BSN) 2025...",
  },
  {
    image: "/galeri/image53.png",
    title:
      "Kominfo Jatim and SMK Telkom Malang Collaborate in Cybersecurity Field",
    location: "Malang",
    date: "18 January 2025",
    description:
      "The rapid development of information technology demands the world of education to continue adjusting educational materials...",
  },
  {
    image: "/galeri/image40.png",
    title:
      "Moklet Bilingual Education is Here! Learn English with SMK Telkom Malang",
    location: "Malang",
    date: "05 December 2024",
    description:
      "From the very beginning, students in this city have been actively working on the English Language Management System (LMS) project named English Discovery...",
  },
  {
    image: "/galeri/image11.png",
    title:
      "SMK Telkom Malang Wins Gold Medal at Jakarta Fiction Festival",
    location: "Jakarta",
    date: "27 August 2024",
    description:
      "SMK Telkom Malang successfully won 10 medals, including 4 gold, 5 silver, and 1 bronze...",
  },
];

const NewsSection = () => {
  return (
    <section className={styles.newsSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>You Might Like</h2>
        <p className={styles.sectionSubtitle}>Find the latest news and information about SMK Telkom Malang</p>
      </div>
      <div className={styles.newsGrid}>
        {newsData.map((item, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.imageContainer}>
              <Image 
                src={item.image} 
                alt={item.title} 
                width={300}
                height={180}
                className={styles.image}
              />
            </div>
            <div className={styles.cardContent}>
              <p className={styles.meta}>
                {item.location}, {item.date}
              </p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.moreButton}>
        See more <span>→</span>
      </button>
    </section>
  );
};

export default NewsSection;
