import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {
    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            paddingTop: 'var(--header-height)',
            overflow: 'hidden',
            backgroundColor: 'var(--bg-primary)'
        }}>
            {/* Background radial gradient */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '50%',
                height: '80%',
                background: 'radial-gradient(circle, rgba(194,65,12,0.05) 0%, rgba(255,255,255,0) 70%)',
                zIndex: 0
            }} />

            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>

                {/* Left Content */}
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                            Hello, I'm
                        </h2>
                        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem' }}>
                            Maddela <span className="text-orange">Yashwanth Sai</span>
                        </h1>

                        {/* Blinking Typewriter Effect */}
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '2rem', minHeight: '1.6em' }}>
                            Aspiring{' '}
                            <span className="text-blue">
                                <TypeAnimation
                                    sequence={[
                                        'Full-Stack Developer',
                                        2000,
                                        'Software Engineer',
                                        2000,
                                    ]}
                                    wrapper="span"
                                    speed={50}
                                    repeat={Infinity}
                                />
                            </span>
                        </h3>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px' }}
                        >
                            I am an innovative and detail-oriented B.Tech student with a strong passion for building user-friendly web interfaces and scalable backend systems.
                        </motion.p>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                            <a href="#projects" className="btn btn-primary">
                                Check Portfolio
                            </a>
                            <a href="#contact" className="btn btn-secondary">
                                Contact Me
                            </a>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)' }}>
                            <a href="https://github.com/MADDELAYASHWANTHSAI" className="social-icon" target="_blank" rel="noopener noreferrer"><Github size={24} /></a>
                            <a href="https://www.linkedin.com/in/maddelayashwanthsai" className="social-icon" target="_blank" rel="noopener noreferrer"><Linkedin size={24} /></a>
                            <a href="https://x.com/YashwanthS83301" className="social-icon" target="_blank" rel="noopener noreferrer"><Twitter size={24} /></a>
                            <a href="mailto:maddelayashwanthsai@gmail.com" className="social-icon"><Mail size={24} /></a>
                        </div>
                    </motion.div>
                </div>

                {/* Right Content - Visuals (Atom Structure) */}
                <div className="hero-visual" style={{ position: 'relative', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                    {/* Atom Container - Static (No Rotation) */}
                    <div className="atom-container">



                        {/* Orbits */}
                        {/* Orbit 1: 0 deg */}
                        <div className="orbit orbit-1">
                            <div className="electron" style={{ animationDelay: '0s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(0deg)' }}>⚛️</div>
                            </div>
                            <div className="electron" style={{ animationDelay: '-6s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(0deg)' }}>🚀</div>
                            </div>
                            <div className="electron" style={{ animationDelay: '-12s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(0deg)' }}>🍃</div>
                            </div>
                        </div>

                        {/* Orbit 2: 60 deg */}
                        <div className="orbit orbit-2">
                            <div className="electron" style={{ animationDelay: '-3s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(-60deg)' }}>📜</div>
                            </div>
                            <div className="electron" style={{ animationDelay: '-9s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(-60deg)' }}>🐘</div>
                            </div>
                            <div className="electron" style={{ animationDelay: '-15s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(-60deg)' }}>🐍</div>
                            </div>
                        </div>

                        {/* Orbit 3: -60 deg */}
                        <div className="orbit orbit-3">
                            <div className="electron" style={{ animationDelay: '-1.5s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(60deg)' }}>🎨</div>
                            </div>
                            <div className="electron" style={{ animationDelay: '-7.5s' }}>
                                <div className="orbit-icon" style={{ transform: 'rotate(60deg)' }}>☕</div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <style>{`
        .atom-container {
            position: relative;
            width: 400px;
            height: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .orbit {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 400px;
            height: 130px; /* Scaled up from 320x100 */
            border: 1px dashed rgba(203, 213, 225, 0.5);
            border-radius: 50%;
            transform-style: preserve-3d;
            box-sizing: border-box;
            pointer-events: none;
        }

        .orbit-1 { transform: translate(-50%, -50%) rotate(0deg); }
        .orbit-2 { transform: translate(-50%, -50%) rotate(60deg); }
        .orbit-3 { transform: translate(-50%, -50%) rotate(-60deg); }

        .electron {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            offset-path: ellipse(200px 65px at 50% 50%);
            animation: move-along-path 18s linear infinite;
            display: flex;
            align-items: center;
            justify-content: center;
            offset-rotate: 0deg;
        }

        .orbit-icon {
            width: 40px;
            height: 40px;
            background: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        @keyframes move-along-path {
            0% { offset-distance: 0%; }
            100% { offset-distance: 100%; }
        }

        .social-icon:hover { color: var(--accent-orange); transform: scale(1.1); transition: all 0.2s; }
      `}</style>
        </section>
    );
}
