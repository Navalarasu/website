const SKILLS = [
    { icon: '⚡', title: 'Programming Languages', cls: 'ta', tags: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'TypeScript', 'SQL'] },
    { icon: '🌐', title: 'Frontend Development', cls: 'tb', tags: ['HTML5', 'CSS3', 'React.js', 'Express.js', 'Node.js'] },
    { icon: '🧠', title: 'Soft Skills', cls: 'tc', tags: ['Communication', 'Team Collaboration', 'Problem Solving', 'Critical Thinking', 'Adaptability', 'Time Management', 'Leadership'] },
];

export default function Skills() {
    return (
        <section id="skills">
            <div className="wrap">
                <p className="stag reveal">// tech stack</p>
                <h2 className="stitle reveal delay-1">My <em>Skills</em></h2>
                <div className="sline reveal delay-2" />
                <div className="skills-grid">
                    {SKILLS.map((s, i) => (
                        <div key={s.title} className={`sk-card reveal delay-${i + 1}`}>
                            <div className="sk-icon">{s.icon}</div>
                            <div className="sk-title">{s.title}</div>
                            <div className="tags">
                                {s.tags.map(t => <span key={t} className={`tag ${s.cls}`}>{t}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
