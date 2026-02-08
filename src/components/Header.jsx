import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Header({ theme, toggleTheme }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 50,
                backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.75)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(12px) saturate(180%)' : 'none',
                boxShadow: isScrolled ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.3s ease'
            }}
        >
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', height: 'var(--header-height)' }}>
                {/* Logo Removed - Aligning content to right */}

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: 'flex', gap: '2rem' }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{
                                fontSize: '1rem',
                                fontWeight: 500,
                                color: 'var(--text-primary)',
                                position: 'relative'
                            }}
                            className="nav-link"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="/resume.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer" style={{ padding: '0.5rem 1.2rem' }}>
                        Resume
                    </a>
                    <button
                        onClick={toggleTheme}
                        className="theme-toggle"
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-primary)',
                            padding: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'color 0.3s ease'
                        }}
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
                    </button>
                </nav>
            </div>
        </header >
    );
}
