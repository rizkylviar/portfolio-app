import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function ProjectsSection() {
    const [ref, isVisible] = useScrollAnimation()

    const projects = [
        { name: "SIMPeL 4 – Ombudsman RI", type: "Government", status: "Active", year: "2022-2025" },
        { name: "SIMAMPU – BNPB", type: "Government", status: "Active", year: "2023-2024" },
        { name: "Portal DPD RI", type: "Government", status: "Active", year: "2024-2025" },
        { name: "Online Fundraising App – BIN", type: "Government", status: "Development", year: "2025" },
        { name: "Data Fusion Application – BIN", type: "Government", status: "Development", year: "2025" },
        { name: "Salesforce Sales Cloud – Daikin", type: "Enterprise", status: "Completed", year: "2022" },
    ]

    return (
        <section id="projects" className="py-24 px-4 bg-gray-100" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl md:text-6xl font-black uppercase">Projects</h2>
                        <div className="flex-1 h-2 bg-black"></div>
                        <span className="font-mono text-2xl">04</span>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="brutal-card p-6 group"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <span className={`px-3 py-1 text-xs font-mono font-bold border-2 border-black ${project.status === 'Active' ? 'bg-white' :
                                            project.status === 'Development' ? 'bg-gray-200' : 'bg-black text-white'
                                        }`}>
                                        {project.status}
                                    </span>
                                    <span className="font-mono text-sm text-gray-600">{project.year}</span>
                                </div>

                                <h3 className="text-lg font-bold mb-2 group-hover:underline">{project.name}</h3>

                                <div className="flex items-center gap-2 mt-4">
                                    <span className="w-2 h-2 bg-black"></span>
                                    <span className="font-mono text-sm">{project.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Entrepreneur Experience */}
                    <div className="mt-12 brutal-card p-8">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 border-4 border-black bg-black text-white flex items-center justify-center text-2xl">
                                🚀
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">Entrepreneur Experience</h3>
                                <p className="font-mono text-sm text-gray-600">Lemmedrink.id • Bandung • 2020</p>
                            </div>
                        </div>
                        <p className="text-lg">
                            Co-Owner of a beverage business with monthly revenue of <span className="bg-black text-white px-2 font-bold">Rp 3,000,000</span>.
                            Managed daily operations, digital marketing through Instagram and online food delivery platforms,
                            serving more than <span className="font-bold">15 customers daily</span>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
