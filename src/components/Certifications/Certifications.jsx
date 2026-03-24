import React from 'react';
import { motion } from 'framer-motion';
import styles from './Certifications.module.css';
import { FiAward } from 'react-icons/fi';

const Certifications = () => {
  const certifications = [
    {
      title: 'Privacy and Security in Online Social Media',
      issuer: 'NPTEL',
      date: 'Nov 2025',
      link: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs117/Course/NPTEL25CS117S135870171410748849.pdf',
      thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'Cloud Database Services Certified Professional',
      issuer: 'Oracle',
      date: 'Oct 2025',
      link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=A0D32F95CB67AD40392D1E5B0AEDB6230854B710F36D9586AFEA79E582DAB29E',
      thumbnail: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'Cloud Infrastructure Certified Generative AI Professional',
      issuer: 'Oracle',
      date: 'Oct 2025',
      link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=D1B0A119ED54413D014B15635EEC1599C4F31E0ED6F7C04306BFAA762BB36075',
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'The Bits and Bytes of Computer Networking',
      issuer: 'Coursera',
      date: 'Sep 2024',
      link: 'https://www.coursera.org/account/accomplishments/verify/G5IR6GN8NYZ6',
      thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <section className={styles.certifications} id="certifications">
      <div className={`container ${styles.certsContainer}`}>
        <motion.div 
          className={styles.heading}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNum}>04.</span>
          <h2>Certifications</h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.certsList}>
          {certifications.map((cert, index) => (
            <motion.a 
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.certCard}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hover"
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.certIcon}>
                <FiAward />
              </div>
              <div className={styles.certDetails}>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.certIssuer}>{cert.issuer}</p>
              </div>
              <div className={styles.certDate}>
                {cert.date}
              </div>

              {/* Hover Thumbnail */}
              <motion.div 
                className={styles.thumbnailWrapper}
                initial="rest"
                variants={{
                  rest: { opacity: 0, scale: 0.8, y: 20 },
                  hover: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, type: "spring", bounce: 0.4 } }
                }}
              >
                <img src={cert.thumbnail} alt={`${cert.title} preview`} className={styles.certThumbnail} />
                <div className={styles.thumbnailOverlay}>
                  <span>Click to view full</span>
                </div>
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
