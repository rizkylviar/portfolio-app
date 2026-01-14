import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function AboutSection() {
    const [ref, isVisible] = useScrollAnimation()

    return (
        <section id="about" className="py-24 px-4" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl md:text-6xl font-black uppercase">About</h2>
                        <div className="flex-1 h-2 bg-black"></div>
                        <span className="font-mono text-2xl">01</span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <div className="brutal-card p-8">
                            <h3 className="text-2xl font-bold mb-6 font-mono uppercase border-b-4 border-black pb-4">
                                Summary
                            </h3>
                            <p className="text-lg leading-relaxed">
                                IT professional with over <span className="bg-black text-white px-2 font-bold">three years</span> of experience
                                in the industry, specializing as a <span className="font-bold">System & Business Analyst</span>,
                                <span className="font-bold"> Technical Writer</span>, <span className="font-bold">QA Manual</span>,
                                and <span className="font-bold">Project Leader</span>.
                            </p>
                            <p className="text-lg leading-relaxed mt-4">
                                Skilled in system requirement analysis, business process design, structured technical documentation,
                                manual testing, and project coordination. Strong analytical, communication, and team management
                                skills with experience handling <span className="bg-black text-white px-2">government</span> and
                                <span className="bg-black text-white px-2"> enterprise-level systems</span>.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {/* Education Cards */}
                            <div className="brutal-card p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 border-4 border-black flex items-center justify-center font-bold text-xl bg-black text-white">
                                        🎓
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">University of Indonesia</h4>
                                        <p className="font-mono text-sm">Bachelor of Information Systems</p>
                                        <p className="text-gray-600 text-sm">Aug 2017 – Feb 2020</p>
                                    </div>
                                </div>
                            </div>

                            <div className="brutal-card p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 border-4 border-black flex items-center justify-center font-bold text-xl bg-black text-white">
                                        🎓
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Telkom University</h4>
                                        <p className="font-mono text-sm">Diploma (D3) in Management Informatics</p>
                                        <p className="text-gray-600 text-sm">Aug 2013 – Sep 2016</p>
                                    </div>
                                </div>
                            </div>

                            {/* Achievement */}
                            <div className="brutal-card p-6 bg-black text-white">
                                <div className="flex items-center gap-4">
                                    <span className="text-4xl">🏆</span>
                                    <div>
                                        <h4 className="font-bold text-lg">Key Achievement</h4>
                                        <p className="font-mono">Increased PNBP by <span className="text-3xl font-black">40%</span></p>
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
