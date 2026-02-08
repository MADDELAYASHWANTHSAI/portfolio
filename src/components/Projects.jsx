import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
    {
        title: 'Upcoming MERN Full Stack App',
        category: 'In Development',
        description: 'An advanced MERN stack application currently designed to solve real-world problems. Features will include secure authentication, real-time updates, and a responsive dashboard. Stay tuned!',
        stack: ['MongoDB', 'Express', 'React', 'Node.js'],
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
        github: '#',
        live: '#',
        isComingSoon: true
    },
    {
        title: 'Personal Portfolio Website',
        category: 'Frontend Development',
        description: 'A modern, responsive personal portfolio built with React and Vite. Features smooth animations using Framer Motion, a clean UI design, and fully responsive layouts for all devices.',
        stack: ['React', 'Vite', 'Framer Motion', 'CSS'],
        image: '/portfolio.png',
        github: '#',
        live: '#'
    },
    {
        title: 'Blood Donation Platform',
        category: 'Full Stack Development',
        description: 'Architected a management system connecting donors and hospitals. Features secure REST APIs, hospital verification workflows, and data security via password hashing and CSRF protection.',
        stack: ['Django', 'Python', 'HTML/CSS', 'MySQL'],
        image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&q=80',
        github: 'https://github.com/MADDELAYASHWANTHSAI/BloodDonation_project.git',
        live: '#'
    },
    {
        title: 'Network Security Dashboard',
        category: 'Big Data & Security',
        description: 'Built a situation awareness system analyzing large network logs to detect anomalies. Includes interactive visual dashboards for traffic trends and incident response readiness.',
        stack: ['Big Data', 'Data Analysis', 'Visualization', 'Security'],
        // Using the uploaded image
        image: '/network-security.png',
        github: '#',
        live: '#'
    }
];

export default function Projects() {
    return (
        <section id="projects" style={{ padding: '5rem 0', backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '5rem' }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Featured <span className="text-orange">Projects</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>A selection of my work.</p>
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                gap: '3rem',
                                alignItems: 'center',
                                direction: index % 2 === 1 ? 'rtl' : 'ltr' // Alternating layout
                            }}
                        >
                            {/* Image Side */}
                            <div
                                className="project-image-container project-card-3d"
                                style={{
                                    position: 'relative',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                    border: '1px solid var(--border-color)',
                                    cursor: 'pointer'
                                }}
                            >
                                {/* Mockup Frame (Simplified) */}
                                <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem' }}>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
                                </div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
                                    className="project-img"
                                />
                            </div>

                            {/* Content Side */}
                            <div style={{ direction: 'ltr' }}>
                                <span className="text-orange" style={{ fontWeight: 600, fontSize: '1rem' }}>{project.category}</span>
                                <h3 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                                    {project.title}
                                    {project.isComingSoon && (
                                        <span style={{
                                            fontSize: '0.8rem',
                                            backgroundColor: 'var(--accent-orange)',
                                            color: 'white',
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '50px',
                                            marginLeft: '1rem',
                                            verticalAlign: 'middle',
                                            display: 'inline-block'
                                        }}>
                                            Coming Soon
                                        </span>
                                    )}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                                    {project.description}
                                </p>

                                {/* Tech Stack Pills */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                                    {project.stack.map(tech => (
                                        <span key={tech} style={{
                                            padding: '0.25rem 0.75rem',
                                            backgroundColor: 'rgba(37, 99, 235, 0.1)',
                                            color: 'var(--accent-blue)',
                                            borderRadius: '999px',
                                            fontSize: '0.875rem',
                                            fontWeight: 600
                                        }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Buttons */}
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <a href={project.live} className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
                                        Visit Site <ExternalLink size={16} />
                                    </a>
                                    <a href={project.github} className="btn btn-secondary" style={{ padding: '0.5rem 1.25rem', gap: '0.5rem', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                                        <Github size={16} /> Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <style>{`
        /* Additional Hover Logic */
      `}</style>
        </section>
    );
}
