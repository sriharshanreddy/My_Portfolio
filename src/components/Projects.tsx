const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with product management, cart, checkout with Stripe payments, and admin dashboard. Built with Next.js, PostgreSQL, and Prisma.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind"],
    github: "https://github.com/sriharshanreddy/ecommerce-platform",
    live: "https://ecommerce-demo.vercel.app",
    featured: true,
    emoji: "🛒",
  },
  {
    title: "Real-Time Chat App",
    description:
      "A real-time messaging application with rooms, direct messages, typing indicators, and file sharing. Powered by Socket.io, Node.js, and React.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
    github: "https://github.com/sriharshanreddy/chat-app",
    live: "https://chat-demo.vercel.app",
    featured: true,
    emoji: "💬",
  },
  {
    title: "Task Management API",
    description:
      "RESTful API for task management with user authentication, role-based access control, task assignments, and email notifications.",
    tags: ["Node.js", "Express", "PostgreSQL", "JWT", "Redis"],
    github: "https://github.com/sriharshanreddy/task-api",
    live: null,
    featured: true,
    emoji: "✅",
  },
  {
    title: "Weather Dashboard",
    description:
      "Interactive weather dashboard with 7-day forecasts, historical data charts, location search, and responsive design using the OpenWeather API.",
    tags: ["React", "TypeScript", "Chart.js", "Tailwind CSS"],
    github: "https://github.com/sriharshanreddy/weather-dashboard",
    live: "https://weather-dash.vercel.app",
    featured: false,
    emoji: "🌤️",
  },
  {
    title: "Blog CMS",
    description:
      "A headless CMS for blogging with a rich markdown editor, tag management, SEO optimization, and RSS feed generation.",
    tags: ["Next.js", "MDX", "Contentful", "TypeScript"],
    github: "https://github.com/sriharshanreddy/blog-cms",
    live: "https://blog-cms-demo.vercel.app",
    featured: false,
    emoji: "📝",
  },
  {
    title: "DevOps Dashboard",
    description:
      "A monitoring dashboard for Docker containers and AWS services, displaying real-time metrics, logs, and alerts.",
    tags: ["React", "Node.js", "Docker", "AWS SDK", "WebSockets"],
    github: "https://github.com/sriharshanreddy/devops-dashboard",
    live: null,
    featured: false,
    emoji: "📊",
  },
];

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">
            What I&apos;ve built
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-gray-400 text-sm uppercase tracking-widest text-center mb-6">
          Other noteworthy projects
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {others.map((project) => (
            <ProjectCard key={project.title} project={project} small />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/sriharshanreddy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-600 text-gray-300 font-semibold hover:border-purple-500 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
            View all on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  small = false,
}: {
  project: (typeof projects)[0];
  small?: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-xl bg-gray-800/50 border border-gray-700/50 card-hover overflow-hidden ${
        small ? "p-5" : "p-6"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={small ? "text-2xl" : "text-3xl"}>{project.emoji}</span>
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub`}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-gray-500 hover:text-white transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>

      <h3 className={`font-bold text-white mb-2 ${small ? "text-base" : "text-lg"}`}>
        {project.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
