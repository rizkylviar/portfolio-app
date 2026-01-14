export default function Footer() {
    return (
        <footer className="py-8 px-4 border-t-4 border-black">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="font-mono text-lg font-bold">
                        RIZKY LIYANOVIAR<span className="animate-blink">_</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="mailto:rizkyliyanoviar11@gmail.com" className="brutal-btn p-2 text-xl">📧</a>
                        <a href="https://www.linkedin.com/in/rizky-liyanoviar/" target="_blank" rel="noopener noreferrer" className="brutal-btn p-2 text-xl">🔗</a>
                        <a href="tel:+6282296138500" className="brutal-btn p-2 text-xl">📞</a>
                    </div>
                    <div className="font-mono text-sm text-gray-600">
                        © 2025 All Rights Reserved
                    </div>
                </div>
            </div>
        </footer>
    )
}
