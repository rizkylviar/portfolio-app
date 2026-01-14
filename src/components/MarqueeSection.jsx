export default function MarqueeSection() {
    const skills = ['System Analysis', 'Business Process', 'UAT Testing', 'Documentation', 'SQL', 'UI Design', 'Project Management', 'Salesforce']

    return (
        <div className="py-6 border-y-4 border-black bg-black text-white overflow-hidden">
            <div className="marquee-content whitespace-nowrap">
                <span className="inline-block">
                    {[...skills, ...skills].map((skill, index) => (
                        <span key={index} className="inline-flex items-center mx-8 text-xl md:text-2xl font-bold font-mono uppercase tracking-wider">
                            <span className="w-3 h-3 bg-white mr-4"></span>
                            {skill}
                        </span>
                    ))}
                </span>
            </div>
        </div>
    )
}
