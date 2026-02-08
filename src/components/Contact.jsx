import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const response = await fetch("https://formsubmit.co/ajax/maddelayashwanthsai@gmail.com", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000); // Reset status after 5s
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
            {/* Background Blobs */}
            <div className="bg-blob" style={{
                top: '20%', left: '10%', width: '300px', height: '300px',
                background: 'rgba(234, 88, 12, 0.08)', animation: 'float 8s ease-in-out infinite'
            }} />
            <div className="bg-blob" style={{
                bottom: '10%', right: '5%', width: '250px', height: '250px',
                background: 'rgba(59, 130, 246, 0.08)', animation: 'float 6s ease-in-out infinite reverse'
            }} />

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Get In <span className="text-orange">Touch</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Have a project in mind or want to collaborate? I'd love to hear from you.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Contact Information</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', backgroundColor: '#fff7ed', borderRadius: '12px', color: 'var(--accent-orange)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Email Me</h4>
                                    <a href="mailto:maddelayashwanthsai@gmail.com" style={{ color: 'var(--text-secondary)' }}>maddelayashwanthsai@gmail.com</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', backgroundColor: '#fff7ed', borderRadius: '12px', color: 'var(--accent-orange)' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Call Me</h4>
                                    <a href="tel:+918688582875" style={{ color: 'var(--text-secondary)' }}>+91 86885 82875</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', backgroundColor: '#fff7ed', borderRadius: '12px', color: 'var(--accent-orange)' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Location</h4>
                                    <span style={{ color: 'var(--text-secondary)' }}>India</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="glass gradient-border-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '3rem', borderRadius: '24px', transition: 'transform 0.3s ease' }}>
                            {/* Hidden Inputs for FormSubmit Configuration */}
                            <input type="hidden" name="_subject" value="New Portfolio Contact Submission!" />
                            <input type="hidden" name="_template" value="table" />
                            <input type="hidden" name="_captcha" value="false" />

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontWeight: 500, fontSize: '0.9rem' }}>Name</label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        type="text"
                                        placeholder="John Doe"
                                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontFamily: 'inherit', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                                    />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontWeight: 500, fontSize: '0.9rem' }}>Email</label>
                                    <input
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        type="email"
                                        placeholder="john@example.com"
                                        style={{
                                            padding: '0.9rem',
                                            borderRadius: '8px',
                                            border: '1px solid var(--border-color)',
                                            background: 'var(--bg-secondary)',
                                            color: 'var(--text-primary)',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontWeight: 500, fontSize: '0.9rem' }}>Subject</label>
                                <input
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    type="text"
                                    placeholder="Project Inquiry"
                                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontFamily: 'inherit', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontWeight: 500, fontSize: '0.9rem' }}>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Tell me about your project..."
                                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontFamily: 'inherit', resize: 'vertical', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="btn btn-primary"
                                style={{ justifyContent: 'center', opacity: status === 'submitting' ? 0.7 : 1 }}
                            >
                                {status === 'submitting' ? <Loader2 className="spin" size={18} /> : 'Send Message'}
                                {status !== 'submitting' && <Send size={18} />}
                            </button>

                            {status === 'success' && (
                                <p style={{ color: '#16a34a', textAlign: 'center', fontWeight: 600 }}>Message sent successfully!</p>
                            )}
                            {status === 'error' && (
                                <p style={{ color: '#ef4444', textAlign: 'center', fontWeight: 600 }}>Something went wrong. Please try again later.</p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
            <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
        </section>
    );
}
