const chips = ['Problem Solver', 'Team Player', 'Quick Learner', 'Open Source Fan', 'Detail Oriented', 'Self-Motivated'];

export default function CareerOverview() {
    return (
        <section id="career" className="alt">
            <div className="wrap">
                <p className="stag reveal">// career overview</p>
                <h2 className="stitle reveal delay-1">Who <em>I Am</em></h2>
                <div className="sline reveal delay-2" />

                <div className="career-grid">
                    <div className="career-avatar-box reveal-left delay-1">
                        <div className="career-avatar">👨‍💻</div>
                        <div className="career-avatar-ring" />
                    </div>

                    <div className="career-text">
                        <p className="reveal delay-1">
                            I'm <strong>Navalarasu M</strong>, a final-year B.E. Computer Science student at
                            Sri Eshwar College of Engineering, Coimbatore, with a passion for building
                            full-stack web applications and AI-powered systems.
                        </p>
                        <p className="reveal delay-2">
                            My journey started with curiosity about how software shapes the world.
                            Today, I craft responsive frontends with <strong>React.js</strong>, build
                            scalable backends with <strong>Node.js &amp; Express</strong>, and explore
                            intelligent solutions using <strong>Machine Learning &amp; CNN models</strong>.
                        </p>
                        <p className="reveal delay-3">
                            I believe great software is not just functional — it should be elegant,
                            performant, and intuitive. Every line of code I write aims to deliver real value.
                        </p>
                        <div className="career-chips reveal delay-4">
                            {chips.map(c => <span key={c} className="chip">{c}</span>)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
