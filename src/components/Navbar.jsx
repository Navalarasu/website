import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    const go = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setOpen(false);
    };

    const links = [
        { label: 'Home', id: 'home' },
        { label: 'Career', id: 'career' },
        { label: 'Skills', id: 'skills' },
        { label: 'Projects', id: 'projects' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
            <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); go('home'); }}>
                NAVAL
            </a>
            <ul className={`nav-links${open ? ' open' : ''}`}>
                {links.map(l => (
                    <li key={l.id}>
                        <a href={`#${l.id}`} onClick={e => { e.preventDefault(); go(l.id); }}>
                            {l.label}
                        </a>
                    </li>
                ))}
            </ul>
            <div className="nav-burger" onClick={() => setOpen(!open)}>
                <span /><span /><span />
            </div>
        </nav>
    );
}
