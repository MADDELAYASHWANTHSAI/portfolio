import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

const education = [
    {
        year: '2023 - 2027',
        title: 'B.Tech in CSE',
        place: 'Guru Nanak Institutions Technical Campus',
        description: 'Currently pursuing Bachelor of Technology in Computer Science. Building a strong foundation in core CS subjects.'
    },
    {
        year: '2021 - 2023',
        title: 'Intermediate (MPC)',
        place: 'Sri Chaitanya Junior College',
        description: 'Completed Intermediate education with a focus on Mathematics, Physics, and Chemistry, securing 83.6%.'
    },
    {
        year: '2019 - 2020',
        title: 'Secondary School',
        place: 'MontFort High School',
        description: 'Completed Secondary School education with a focus on Mathematics, Physics and securing 98%.'
    }
];

export default function About() {
    return (
        <section id="about" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
            {/* Background Blobs */}
            <div className="bg-blob" style={{
                top: '10%', right: '5%', width: '300px', height: '300px',
                background: 'rgba(59, 130, 246, 0.1)', animation: 'float 8s ease-in-out infinite'
            }} />
            <div className="bg-blob" style={{
                bottom: '10%', left: '5%', width: '250px', height: '250px',
                background: 'rgba(234, 88, 12, 0.1)', animation: 'float 6s ease-in-out infinite reverse'
            }} />

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30, rotateX: 10 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '5rem', perspective: '1000px' }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        My <span className="text-orange">Education</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        My academic journey and qualifications that have shaped my technical foundation.
                    </p>
                </motion.div>

                <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                    {/* Vertical Line */}
                    <div style={{
                        position: 'absolute',
                        left: '20px',
                        top: '0',
                        bottom: '0',
                        width: '4px',
                        background: 'linear-gradient(to bottom, var(--accent-orange), var(--accent-blue), transparent)',
                        borderRadius: '4px',
                        opacity: 0.3
                    }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                        {education.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: -50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                style={{ display: 'flex', gap: '2rem', position: 'relative' }}
                                className="timeline-item"
                            >
                                {/* Dot */}
                                <div style={{
                                    minWidth: '42px',
                                    height: '42px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    border: '4px solid var(--accent-orange)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 2,
                                    boxShadow: '0 0 0 4px rgba(234, 88, 12, 0.1)'
                                }}>
                                    <GraduationCap size={20} color="var(--accent-orange)" />
                                </div>

                                {/* Content Card with 3D Effect */}
                                <div
                                    className="card-hover-3d"
                                    style={{
                                        backgroundColor: 'var(--card-bg)',
                                        padding: '2rem',
                                        borderRadius: '16px',
                                        border: '1px solid var(--border-color)',
                                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
                                        flex: 1
                                    }}
                                >
                                    <span style={{
                                        display: 'inline-block',
                                        padding: '0.35rem 1rem',
                                        background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
                                        color: 'var(--accent-orange)',
                                        borderRadius: '999px',
                                        fontSize: '0.85rem',
                                        fontWeight: 600,
                                        marginBottom: '0.75rem'
                                    }}>
                                        {item.year}
                                    </span>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{item.title}</h3>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1rem', fontWeight: 500 }}>
                                        {item.place}
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
