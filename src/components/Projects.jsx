const PROJECTS = [
    {
        icon: '🎵',
        title: 'Music System',
        desc: 'A full-featured web-based music player with playlist management, real-time audio visualizer, search functionality, and a clean, responsive UI. Supports local and streamed audio with queue controls.',
        tech: ['React.js', 'Node.js', 'Express.js', 'HTML5 Audio API', 'CSS3'],
        gh: 'https://github.com/Navalarasu',
        demo: '#',
    },
    {
        icon: '🌿',
        title: 'Plant Disease Detection',
        desc: 'An AI-powered web application that uses a Convolutional Neural Network (CNN) trained on leaf image datasets to detect plant diseases with high accuracy, helping farmers diagnose crop issues in real time.',
        tech: ['Python', 'TensorFlow', 'CNN', 'FastAPI', 'React.js'],
        gh: 'https://github.com/Navalarasu',
        demo: '#',
    },
];

export default function Projects() {
    return (
        <section id="projects" className="alt">
            <div className="wrap">
                <p className="stag reveal">// what i've built</p>
                <h2 className="stitle reveal delay-1">Featured <em>Projects</em></h2>
                <div className="sline reveal delay-2" />
                <div className="proj-grid">
                    {PROJECTS.map((p, i) => (
                        <div key={p.title} className={`proj-card reveal delay-${i + 1}`}>
                            <span className="proj-num">0{i + 1}</span>
                            <div className="proj-icon">{p.icon}</div>
                            <h3 className="proj-title">{p.title}</h3>
                            <p className="proj-desc">{p.desc}</p>
                            <div className="proj-tech">
                                {p.tech.map(t => <span key={t} className="proj-tt">{t}</span>)}
                            </div>
                            <div className="proj-links">
                                <a href={p.gh} className="proj-link" target="_blank" rel="noreferrer">⟨/⟩ Code</a>
                                <a href={p.demo} className="proj-link">↗ Live Demo</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
