import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function ExperienceSection() {
    const [ref, isVisible] = useScrollAnimation()
    const [activeExp, setActiveExp] = useState(0)

    const experiences = [
        {
            company: "PT. Sangkuriang Internasional",
            location: "Bandung",
            role: "Business and System Analyst",
            period: "Aug 2022 – Present",
            description: [
                "Analyze business requirements and translate them into technical specifications",
                "Design business process flows to support effective system development",
                "Coordinate with developers during implementation and validation testing",
                "Create technical documentation (BRD, FSD, API Documentation, User Manuals)",
                "Perform Functional Testing, Regression Testing, and UAT",
                "Lead projects and manage timelines"
            ],
            projects: [
                "SIMPeL 4 – Ombudsman RI",
                "SIMAMPU – BNPB",
                "Portal DPD RI",
                "Online Fundraising & Propaganda App – BIN",
                "Data Fusion Application – BIN"
            ]
        },
        {
            company: "PT. Trimitra Sistem Solusindo",
            location: "Jakarta",
            role: "CRM Functional Consultant",
            period: "Apr 2022 – Jul 2022",
            description: [
                "Conduct requirement gathering and business process analysis",
                "Design business process flows and system architecture",
                "Deliver Salesforce prototyping demos",
                "Create Blueprint Documents including Scope of Work and ERD",
                "Write UAT scripts based on client scenarios"
            ],
            projects: [
                "Salesforce Sales Cloud – PT. Daikin Airconditioning Indonesia"
            ]
        },
        {
            company: "Ministry of Transportation",
            location: "Balikpapan",
            role: "IT Staff",
            period: "Jan 2021 – Jan 2022",
            description: [
                "Process 1,000+ monthly operational data records",
                "Analyze ship arrival and departure data",
                "Manage daily reporting for ~40 ships",
                "Perform IT asset maintenance",
                "Design banners, posters, and logos"
            ],
            projects: [
                "Project Perubahan – Sea Transport Traffic Sector"
            ]
        }
    ]

    return (
        <section id="experience" className="py-24 px-4 bg-gray-100" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl md:text-6xl font-black uppercase">Experience</h2>
                        <div className="flex-1 h-2 bg-black"></div>
                        <span className="font-mono text-2xl">02</span>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Company Tabs */}
                        <div className="space-y-4">
                            {experiences.map((exp, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveExp(index)}
                                    className={`w-full text-left p-4 border-4 border-black transition-all font-mono ${activeExp === index
                                            ? 'bg-black text-white shadow-brutal-lg translate-x-2'
                                            : 'bg-white hover:translate-x-1 hover:shadow-brutal'
                                        }`}
                                >
                                    <div className="font-bold text-sm uppercase">{exp.role}</div>
                                    <div className="text-xs mt-1 opacity-70">{exp.company}</div>
                                </button>
                            ))}
                        </div>

                        {/* Experience Details */}
                        <div className="lg:col-span-2">
                            <div className="brutal-card p-8">
                                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold">{experiences[activeExp].role}</h3>
                                        <p className="font-mono text-lg">{experiences[activeExp].company}</p>
                                        <p className="text-gray-600">{experiences[activeExp].location}</p>
                                    </div>
                                    <div className="brutal-card px-4 py-2 bg-black text-white font-mono text-sm">
                                        {experiences[activeExp].period}
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {experiences[activeExp].description.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="w-2 h-2 bg-black mt-2 flex-shrink-0"></span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div>
                                    <h4 className="font-bold font-mono uppercase text-sm mb-4 border-b-2 border-black pb-2">
                                        Related Projects
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {experiences[activeExp].projects.map((project, index) => (
                                            <span key={index} className="brutal-card px-3 py-1 text-sm font-mono bg-gray-100">
                                                {project}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
