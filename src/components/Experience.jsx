import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Code2 } from 'lucide-react';

export default function Experience() {
    return (
        <section id="experience" style={{ padding: '8rem 0', backgroundColor: 'var(--bg-primary)', overflow: 'hidden' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '5rem' }}
                >
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', position: 'relative', display: 'inline-block' }}>
                        My <span className="text-orange">Journey</span>
                        {/* Decorative Underline */}
                        <span style={{
                            position: 'absolute',
                            bottom: '-10px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '60px',
                            height: '4px',
                            borderRadius: '2px',
                            background: 'var(--accent-orange)'
                        }}></span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '1.5rem', fontSize: '1.1rem' }}>
                        Professional milestones and internships.
                    </p>
                </motion.div>

                <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto', paddingLeft: '2rem' }}>
                    {/* Timeline Line */}
                    <div style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        bottom: '0',
                        width: '2px',
                        background: 'linear-gradient(to bottom, var(--accent-orange), var(--accent-blue), transparent)'
                    }}></div>

                    {/* Timeline Item 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '4rem' }}
                    >
                        {/* Timeline Dot */}
                        <div style={{
                            position: 'absolute',
                            left: '-9px',
                            top: '0',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: 'var(--bg-primary)',
                            border: '4px solid var(--accent-orange)',
                            boxShadow: '0 0 10px var(--accent-orange)'
                        }}></div>

                        {/* Content Card */}
                        <div
                            className="experience-card glass"
                            style={{
                                padding: '2.5rem',
                                borderRadius: '24px',
                                borderLeft: '4px solid var(--accent-orange)',
                                position: 'relative',
                                background: 'var(--card-bg)', // Ensure dark mode support
                                overflow: 'hidden'
                            }}
                        >
                            {/* Decorative Background Icon */}
                            <Code2
                                size={200}
                                style={{
                                    position: 'absolute',
                                    right: '-20px',
                                    bottom: '-20px',
                                    opacity: 0.05,
                                    color: 'var(--text-primary)',
                                    transform: 'rotate(-15deg)'
                                }}
                            />

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    background: 'rgba(234, 88, 12, 0.1)',
                                    color: 'var(--accent-orange)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '50px',
                                    alignSelf: 'flex-start',
                                    fontWeight: 600,
                                    fontSize: '0.9rem'
                                }}>
                                    <Calendar size={14} />
                                    <span>Dec 2025 – Present</span>
                                </div>
                                <h3 style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem', color: 'var(--text-primary)' }}>
                                    MERN Stack Developer Intern
                                </h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                    <Briefcase size={18} />
                                    <span>Emertxe Information Technologies</span>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', position: 'relative', zIndex: 1 }}>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Key Responsibilities</h4>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                        {[
                                            "Developing full-stack web applications using MongoDB, Express.js, React.js, and Node.js",
                                            "Building responsive user interfaces with React",
                                            "Creating RESTful APIs using Node.js and Express"
                                        ].map((item, i) => (
                                            <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                                <span style={{ minWidth: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-orange)', marginTop: '0.6rem' }}></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Skills Applied</h4>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                        {[
                                            "Working with databases using MongoDB",
                                            "Collaborating with team members on industry best practices",
                                            "Debugging, testing, and improving application performance"
                                        ].map((item, i) => (
                                            <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                                <span style={{ minWidth: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)', marginTop: '0.6rem' }}></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <style>{`
                    .experience-card {
                        transition: transform 0.3s ease, box-shadow 0.3s ease;
                    }
                    .experience-card:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 20px 40px -10px rgba(0,0,0,0.1);
                    }
                `}</style>
            </div>
        </section>
    );
}
