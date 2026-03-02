export default function Hero() {
    const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section className="hero" id="home">
            <div className="hero-orb orb1" />
            <div className="hero-orb orb2" />
            <div className="hero-orb orb3" />

            <div className="hero-content">
                <div className="hero-badge">
                    <span className="dot" />
                    Available for Opportunities
                </div>

                {/* Name on ONE single line */}
                <h1 className="hero-title">
                    <span className="nm-first">Navalarasu</span>
                    <span className="nm-space" />
                    <span className="nm-last">M</span>
                </h1>

                <p className="hero-role">
                    <strong>Full Stack Developer</strong> &amp; <strong>AI Enthusiast</strong>
                </p>

                <p className="hero-desc">
                    Building elegant digital experiences with clean code, modern frameworks,
                    and a passion for turning complex problems into simple, beautiful solutions.
                </p>

                <div className="hero-btns">
                    <a href="#projects" className="btn btn-fill" onClick={e => { e.preventDefault(); go('projects'); }}>
                        View Projects
                    </a>
                    <a href="#contact" className="btn btn-ghost" onClick={e => { e.preventDefault(); go('contact'); }}>
                        Contact Me
                    </a>
                </div>
            </div>

            <div className="scroll-hint">
                <div className="scroll-mouse"><div className="scroll-w" /></div>
                <span>SCROLL</span>
            </div>
        </section>
    );
}
