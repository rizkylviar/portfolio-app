import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function SkillsSection() {
    const [ref, isVisible] = useScrollAnimation()

    const hardSkills = [
        "System Analysis", "Business Process Analysis", "UAT Testing",
        "Technical Documentation", "Research & Planning", "SQL",
        "Hardware & Software Maintenance", "Administration", "UI/Graphic Design"
    ]

    const softSkills = [
        "Critical & Analytical Thinking", "Creative Problem Solving",
        "Time Management", "Discipline & Attention to Detail", "Teamwork"
    ]

    const tools = [
        "Microsoft Word", "Excel", "PowerPoint", "Project",
        "Visio", "Draw.io", "Canva", "Salesforce",
        "Adobe XD", "Figma", "Jira", "Trello", "Celoxis"
    ]

    return (
        <section id="skills" className="py-24 px-4" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl md:text-6xl font-black uppercase">Skills</h2>
                        <div className="flex-1 h-2 bg-black"></div>
                        <span className="font-mono text-2xl">03</span>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Hard Skills */}
                        <div className="brutal-card p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 border-4 border-black bg-black text-white flex items-center justify-center text-2xl">
                                    ⚡
                                </div>
                                <h3 className="text-xl font-bold font-mono uppercase">Hard Skills</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {hardSkills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="brutal-btn px-3 py-2 text-sm font-mono"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Soft Skills */}
                        <div className="brutal-card p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 border-4 border-black bg-black text-white flex items-center justify-center text-2xl">
                                    🧠
                                </div>
                                <h3 className="text-xl font-bold font-mono uppercase">Soft Skills</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {softSkills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="brutal-btn px-3 py-2 text-sm font-mono"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Tools */}
                        <div className="brutal-card p-8 md:col-span-2 lg:col-span-1">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 border-4 border-black bg-black text-white flex items-center justify-center text-2xl">
                                    🛠️
                                </div>
                                <h3 className="text-xl font-bold font-mono uppercase">Tools</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {tools.map((tool, index) => (
                                    <span
                                        key={index}
                                        className="brutal-btn px-3 py-2 text-sm font-mono"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Languages */}
                    <div className="mt-8 brutal-card p-8 bg-black text-white">
                        <div className="flex flex-wrap items-center justify-center gap-8">
                            <div className="flex items-center gap-4">
                                <span className="text-3xl">🇮🇩</span>
                                <div>
                                    <div className="font-bold font-mono">Indonesian</div>
                                    <div className="text-sm opacity-70">Fluent</div>
                                </div>
                            </div>
                            <div className="w-px h-12 bg-white/30"></div>
                            <div className="flex items-center gap-4">
                                <span className="text-3xl">🇬🇧</span>
                                <div>
                                    <div className="font-bold font-mono">English</div>
                                    <div className="text-sm opacity-70">Intermediate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
