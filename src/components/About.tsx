export default function About() {
  const stats = [
    { label: "Years Experience", value: "3+" },
    { label: "Projects Completed", value: "20+" },
    { label: "Technologies", value: "15+" },
    { label: "Happy Clients", value: "10+" },
  ];

  return (
    <section id="about" className="py-24 bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Avatar / Visual */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 rotate-6 opacity-30" />
              <div className="relative w-full h-full rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center overflow-hidden">
                <div className="text-center p-6">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-4xl font-bold text-white">
                    SH
                  </div>
                  <p className="text-gray-300 font-semibold text-lg">
                    Sri Harshan Reddy
                  </p>
                  <p className="text-purple-400 text-sm">Full Stack Developer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Building the future, one line of code at a time
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              I&apos;m a passionate Full Stack Developer with 3+ years of
              experience building modern web applications. I specialize in
              React, Next.js, Node.js, and cloud technologies, crafting
              solutions that are both technically robust and user-friendly.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              When I&apos;m not coding, I enjoy exploring new technologies,
              contributing to open source, and sharing knowledge with the
              developer community. I believe in writing clean, maintainable
              code and following best practices.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {[
                "Problem Solver",
                "Team Player",
                "Quick Learner",
                "Detail-Oriented",
              ].map((trait) => (
                <span
                  key={trait}
                  className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm"
                >
                  {trait}
                </span>
              ))}
            </div>

            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Resume
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-gray-800/50 border border-gray-700/50"
            >
              <p className="text-3xl font-extrabold gradient-text mb-1">
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
