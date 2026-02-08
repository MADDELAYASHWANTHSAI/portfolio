import React from 'react';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ padding: '2rem 0', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', marginTop: 'auto', borderTop: '1px solid var(--border-color)' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <a href="https://github.com/MADDELAYASHWANTHSAI" style={{ color: '#94a3b8', transition: 'color 0.2s' }} className="footer-link" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
                    <a href="https://www.linkedin.com/in/maddelayashwanthsai" style={{ color: '#94a3b8', transition: 'color 0.2s' }} className="footer-link" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
                    <a href="https://x.com/YashwanthS83301" style={{ color: '#94a3b8', transition: 'color 0.2s' }} className="footer-link" target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                    <span>© {new Date().getFullYear()} Yashwanth Sai. All rights reserved.</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: '#64748b' }}>
                    <span>Made with</span>
                    <Heart size={14} fill="#ef4444" color="#ef4444" />
                    <span>using React & Vite</span>
                </div>
            </div>
            <style>{`
        .footer-link:hover { color: white !important; }
      `}</style>
        </footer>
    );
}
