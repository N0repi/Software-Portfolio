const skillCategories = [
  {
    title: "Frontend & Web",
    icon: "🎨",
    skills: ["React / Next.js", "JavaScript (ES6+)", "HTML/CSS", "GraphQL"],
  },
  {
    title: "Blockchain & Web3",
    icon: "⛓️",
    skills: [
      "Solidity",
      "ethers.js / Wagmi",
      "Smart Contracts",
      "The Graph / IPFS",
    ],
  },
  {
    title: "AI/ML & Python",
    icon: "🤖",
    skills: ["Stable Diffusion", "PyTorch", "Python", "LoRA Training"],
  },
  {
    title: "DevOps & Infrastructure",
    icon: "🚀",
    skills: ["Docker / LXC", "Linux", "AWS / GCS", "Redis / MongoDB"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          My <span className="text-[var(--accent)]">Skills</span>
        </h2>
        <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-8"></div>

        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Some of the technologies and tools I work with.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6 hover:shadow-xl transition-all hover:border-[var(--accent)]"
            >
              <div className="flex flex-col items-center text-center mb-4">
                <span className="text-4xl mb-2">{category.icon}</span>
                <h3 className="text-lg font-bold">{category.title}</h3>
              </div>

              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-foreground/80 flex items-center gap-2"
                  >
                    <span className="text-[var(--accent)]">•</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Technologies */}
        <div className="mt-12 p-8 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl">
          <h3 className="text-xl font-bold mb-6 text-center">
            Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "JavaScript",
              "Solidity",
              "Python",
              "React",
              "Next.js",
              "Wagmi",
              "ethers.js",
              "IPFS",
              "Uniswap V3",
              "Chainlink",
              "OpenZeppelin",
              "Docker",
              "LXC",
              "Linux",
              "Proxmox",
              "AWS",
              "GCS",
              "Redis",
              "MongoDB",
              "SQL",
              "Git",
              "GraphQL",
              "The Graph",
              "Stable Diffusion",
              "PyTorch",
              "ControlNet",
              "LoRA",
              "Stripe API",
              "CI/CD",
              "VoIP",
              "Networking",
              "Vite",
              "Zoho CRM",
              "Supabase",
              "Network mirroring",
              "Fuse.js",
              "OAuth 2.0",
              "Webhooks",
              "Multi-tenant architecture",
              "Tenant isolation",
              "Tenant credentials",
              "Tenant favorites",
              "Tenant portal visibility flags",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-[var(--accent)]/10 text-[var(--accent)] rounded-lg text-sm font-medium border border-[var(--accent)]/20 hover:bg-[var(--accent)] hover:text-white transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
