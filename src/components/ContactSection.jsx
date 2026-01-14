import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function ContactSection() {
    const [ref, isVisible] = useScrollAnimation()

    return (
        <section id="contact" className="py-24 px-4" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl md:text-6xl font-black uppercase">Contact</h2>
                        <div className="flex-1 h-2 bg-black"></div>
                        <span className="font-mono text-2xl">05</span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold mb-6">
                                Let's work together!
                            </h3>
                            <p className="text-xl mb-8">
                                I'm currently available for new opportunities. Whether you have a project in mind
                                or just want to chat, feel free to reach out!
                            </p>

                            <div className="space-y-4">
                                <a href="mailto:rizkyliyanoviar11@gmail.com" className="brutal-card p-6 flex items-center gap-4 group">
                                    <div className="w-14 h-14 border-4 border-black bg-black text-white flex items-center justify-center text-2xl group-hover:bg-white group-hover:text-black transition-all">
                                        📧
                                    </div>
                                    <div>
                                        <div className="font-mono text-sm text-gray-600 uppercase">Email</div>
                                        <div className="font-bold text-lg">rizkyliyanoviar11@gmail.com</div>
                                    </div>
                                </a>

                                <a href="tel:+6282296138500" className="brutal-card p-6 flex items-center gap-4 group">
                                    <div className="w-14 h-14 border-4 border-black bg-black text-white flex items-center justify-center text-2xl group-hover:bg-white group-hover:text-black transition-all">
                                        📞
                                    </div>
                                    <div>
                                        <div className="font-mono text-sm text-gray-600 uppercase">Phone</div>
                                        <div className="font-bold text-lg">+62 822-9613-8500</div>
                                    </div>
                                </a>

                                <a href="https://www.linkedin.com/in/rizky-liyanoviar/" target="_blank" rel="noopener noreferrer" className="brutal-card p-6 flex items-center gap-4 group">
                                    <div className="w-14 h-14 border-4 border-black bg-black text-white flex items-center justify-center text-2xl group-hover:bg-white group-hover:text-black transition-all">
                                        🔗
                                    </div>
                                    <div>
                                        <div className="font-mono text-sm text-gray-600 uppercase">LinkedIn</div>
                                        <div className="font-bold text-lg">linkedin.com/in/rizky-liyanoviar</div>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="brutal-card p-8 bg-black text-white">
                            <h4 className="text-2xl font-bold mb-6 font-mono">Certification & Training</h4>
                            <div className="brutal-card bg-white text-black p-6">
                                <div className="flex items-start gap-4">
                                    <span className="text-3xl">🏅</span>
                                    <div>
                                        <h5 className="font-bold text-lg">General Training</h5>
                                        <p className="text-gray-600 mt-1">Communication Skill, Interpersonal Skill, Etiquette Skill</p>
                                        <p className="font-mono text-sm mt-2 bg-black text-white inline-block px-3 py-1">
                                            Asian Games 2018 Preparation
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 text-center">
                                <p className="font-mono text-sm opacity-70 mb-4">Ready to collaborate?</p>
                                <a
                                    href="mailto:rizkyliyanoviar11@gmail.com"
                                    className="brutal-btn bg-white text-black px-8 py-4 text-lg font-mono uppercase tracking-wider inline-block"
                                >
                                    Send Message →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
