import React from 'react';
import { motion } from 'framer-motion';

const skillsData = {
    Languages: [
        { name: 'Java', icon: '☕' },
        { name: 'Python', icon: '🐍' },
        { name: 'JavaScript', icon: '📜' },
        { name: 'C++', icon: '⚡' },
        { name: 'SQL', icon: '🗄️' },
    ],
    Frontend: [
        { name: 'HTML & CSS', icon: '🎨' },
        { name: 'React', icon: '⚛️' },
        { name: 'Tailwind', icon: '🌊' },
        { name: 'Framer Motion', icon: '✨' },
        { name: 'Bootstrap', icon: '🅱️' },
        { name: 'TypeScript', icon: '📘' },
    ],
    Backend: [
        { name: 'Django', icon: '🎸' },
        { name: 'Spring Boot', icon: '🍃' },
        { name: 'FastAPI', icon: '⚡' },
        { name: 'Node.js', icon: '🟢' },
        { name: 'MySQL', icon: '🐬' },
        { name: 'PostgreSQL', icon: '🐘' },
        { name: 'MongoDB', icon: '🥬' },
    ],
    Tools: [
        { name: 'Git & GitHub', icon: '📦' },
        { name: 'Postman', icon: '🚀' },
        { name: 'VS Code', icon: '📝' },
        { name: 'Docker', icon: '🐳' },
        { name: 'AWS', icon: '☁️' },
        { name: 'Linux', icon: '🐧' },
        { name: 'Jira', icon: '🎫' },
    ]
};

const SkillCategory = ({ title, items }) => (
    <div style={{ marginBottom: '4rem' }}>
        <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '1.5rem',
            color: 'var(--text-primary)',
            paddingLeft: '1rem',
            borderLeft: '4px solid var(--accent-orange)'
        }}>
            {title}
        </h3>
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: '1.5rem'
        }}>
            {items.map((skill, index) => (
                <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, type: 'spring' }}
                    className="skill-card card-hover-3d"
                    style={{
                        padding: '1.5rem',
                        backgroundColor: 'var(--card-bg)',
                        borderRadius: '16px',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1rem',
                        textAlign: 'center',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
                        transformStyle: 'preserve-3d',
                        perspective: '1000px'
                    }}
                >
                    <div style={{ fontSize: '2.5rem' }}>{skill.icon}</div>
                    <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{skill.name}</span>
                </motion.div>
            ))}
        </div>
    </div>
);

export default function Skills() {
    return (
        <section id="skills" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '5rem' }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Technical <span className="text-orange">Proficiency</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        My technical toolbelt for building scalable applications.
                    </p>
                </motion.div>

                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <SkillCategory title="Languages" items={skillsData.Languages} />
                    <SkillCategory title="Frontend Development" items={skillsData.Frontend} />
                    <SkillCategory title="Backend & Databases" items={skillsData.Backend} />
                    <SkillCategory title="Tools & DevOps" items={skillsData.Tools} />
                </div>
            </div>

            <style>{`
                .skill-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1) !important;
                    border-color: var(--accent-orange) !important;
                    transition: all 0.3s ease;
                }
            `}</style>
        </section>
    );
}
