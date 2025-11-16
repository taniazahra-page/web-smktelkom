'use client';

import styles from './NewsDetail.module.css';
import Image from 'next/image';

export default function NewsDetail() {
  return (
    <section className={styles.container}>
      {/* ===================== KONTEN UTAMA ===================== */}
      <article className={styles.mainContent}>
        <h1 className={styles.title}>
        Sweeping Medals! Telkom Vocational School Malang Successfully Leads East Java to Become Overall Champion in the National Student Competition (LKS).
        </h1>
        <p className={styles.date}>12 June 2025</p>

        <div className={styles.mainImage}>
          <Image
            src="/galeri/image50.png"
            alt="SMK Telkom Malang LKS Nasional"
            width={800}
            height={450}
          />
        </div>

        <div className={styles.textContent}>
          <p>
            Telkom Vocational School Malang successfully showcased its outstanding achievements in the National Student Competition (LKS) held in Lampung. Representing East Java Province, Telkom Vocational School Malang successfully won one gold medal and two silver medals from three competition categories, namely Cloud Computing, Mobile Robotics, and Cyber Security.
          </p>
          <p>
            In this prestigious competition, Teguh Bayu Pratama successfully won the gold medal in the Cloud Computing category.
          </p>
          <p>
            This achievement is even more special with Daniel Dhaniiswara and Farhan Diwan Ananta winning two silver medals in the Cyber Security category, and Navan Exza Yusvanda and Ibani Muhammad Hillabi winning two silver medals in the Mobile Robotics category.
          </p>
          <p>
            Headmaster of Telkom Vocational School Malang, Rahmat Dwi Djatmiko, expressed his pride and joy.
          </p>
          <blockquote>
            "We are very proud of the outstanding achievements won by our students. These medals are a testament to hard work and dedication that never tired. Congratulations to East Java Province, which once again became the overall champion," he said.
          </blockquote>
          <p>
            This achievement is a testament to Telkom Vocational School Malang's continued innovation and becoming a pioneer in technology education in Indonesia. For those who want to be part of the generation of competent people in technology, join Telkom Vocational School Malang, the first and best vocational school in Indonesia!
          </p>
        </div>
      </article>

      {/* ===================== SIDEBAR ===================== */}
      <aside className={styles.sidebar}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Latest news</h3>
          <ul className={styles.newsList}>
            <li>A Proud Achievement! M. Rezky Ekastama Wins Gold Medal in IT Software Solutions for Business</li>
            <li>Ready to Represent Indonesia, Jean, Shabri, and Syafakarim Successfully Won First Place in Standardization Competition</li>
            <li>Contributing Most Medals in LKS Province, Making East Java Province the Overall Champion</li>
            <li>SMK Telkom Malang's Achievement at ASEAN Youth Camp 2025: AI Hackathon For Green Sustainability</li>
            <li>New Academic Year Has Begun, SMK Telkom Malang Welcomes New Students with MPLS</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Big News</h3>
          <div className={styles.bigNews}>
            <div className={styles.bigCard}>
              <Image src="/galeri/image51.png" alt="Berita Besar 1" width={350} height={180} />
              <p>Perjusa Greeted with Great Enthusiasm, Ambalan Council Prepares for a Fiery Opening</p>
            </div>
            <div className={styles.bigCard}>
              <Image src="/galeri/image52.png" alt="Berita Besar 2" width={350} height={180} />
              <p>End of Osis Period, Next Period Selection Welcomed Directly by 5 Judges</p>
            </div>
            <div className={styles.bigCard}>
              <Image src="/galeri/image53.png" alt="Berita Besar 3" width={350} height={180} />
              <p>More than 30 Universities Stand in the Auditorium, Served by Students/i SMK Telkom Malang</p>
            </div>
            <div className={styles.bigCard}>
              <Image src="/galeri/image54.png" alt="Berita Besar 4" width={350} height={180} />
              <p>Collaboration between Student Council and Class Teachers for the Development of Students Who Are Better and More Advanced</p>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
