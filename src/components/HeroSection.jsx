import { useState, useEffect } from 'react'

export default function HeroSection() {
    const titles = ['System Analyst', 'Business Analyst', 'Technical Writer', 'QA Manual', 'Project Leader']
    const [currentTitle, setCurrentTitle] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTitle((prev) => (prev + 1) % titles.length)
        }, 2500)
        return () => clearInterval(interval)
    }, [])

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
            <div className="max-w-7xl mx-auto w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="inline-block brutal-card px-4 py-2 animate-bounce-in">
                            <span className="font-mono text-sm tracking-widest uppercase">👋 Welcome to my portfolio</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none animate-slide-up">
                            <span className="glitch" data-text="RIZKY">RIZKY</span>
                            <br />
                            <span className="text-white bg-black px-4 inline-block mt-2 border-4 border-black">LIYANOVIAR</span>
                        </h1>

                        <div className="brutal-card p-4 inline-block animate-slide-up stagger-2">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-black animate-pulse rounded-full"></div>
                                <span className="font-mono text-lg md:text-xl font-bold">
                                    {titles[currentTitle]}
                                </span>
                            </div>
                        </div>

                        <p className="text-lg md:text-xl max-w-xl animate-fade-in stagger-3" style={{ animationDelay: '0.6s' }}>
                            IT professional with <span className="bg-black text-white px-2 font-bold">3+ years</span> of experience
                            specializing in system analysis, business process design, and project management.
                        </p>

                        <div className="flex flex-wrap gap-4 animate-slide-up stagger-4">
                            <a href="#contact" className="brutal-btn-black px-8 py-4 text-lg font-mono uppercase tracking-wider">
                                Contact Me →
                            </a>
                            <a href="#experience" className="brutal-btn px-8 py-4 text-lg font-mono uppercase tracking-wider">
                                View Work
                            </a>
                        </div>

                        {/* Contact Info */}
                        <div className="flex flex-wrap gap-4 pt-4 animate-fade-in stagger-5">
                            <a href="mailto:rizkyliyanoviar11@gmail.com" className="brutal-card px-4 py-2 flex items-center gap-2 text-sm font-mono">
                                <span>📧</span> Email
                            </a>
                            <a href="https://www.linkedin.com/in/rizky-liyanoviar/" target="_blank" rel="noopener noreferrer" className="brutal-card px-4 py-2 flex items-center gap-2 text-sm font-mono">
                                <span>🔗</span> LinkedIn
                            </a>
                            <a href="tel:+6282296138500" className="brutal-card px-4 py-2 flex items-center gap-2 text-sm font-mono">
                                <span>📞</span> Phone
                            </a>
                        </div>
                    </div>

                    {/* Right Content - Decorative */}
                    <div className="relative hidden lg:block">
                        <div className="brutal-card p-8 animate-float">
                            <div className="aspect-square relative">
                                {/* Decorative Elements */}
                                <div className="absolute inset-0 border-4 border-black"></div>
                                <div className="absolute inset-4 border-4 border-black bg-gray-100"></div>
                                <div className="absolute inset-8 border-4 border-black bg-white flex items-center justify-center">
                                    <span className="text-8xl font-black font-mono">R</span>
                                </div>

                                {/* Floating badges */}
                                <div className="absolute -top-4 -right-4 brutal-card px-3 py-1 bg-black text-white font-mono text-sm animate-bounce">
                                    3+ Years
                                </div>
                                <div className="absolute -bottom-4 -left-4 brutal-card px-3 py-1 font-mono text-sm animate-bounce" style={{ animationDelay: '0.5s' }}>
                                    7+ Projects
                                </div>
                            </div>
                        </div>

                        {/* Decorative shapes */}
                        <div className="absolute -top-8 -left-8 w-16 h-16 border-4 border-black bg-white animate-rotate" style={{ animationDuration: '20s' }}></div>
                        <div className="absolute -bottom-8 -right-8 w-12 h-12 border-4 border-black bg-black animate-rotate" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
