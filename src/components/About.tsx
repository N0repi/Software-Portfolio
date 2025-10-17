export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          About <span className="text-[var(--accent)]">Me</span>
        </h2>
        <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-full h-96 bg-gradient-to-br from-[var(--accent)]/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-[var(--card-border)] shadow-xl">
              <div className="text-9xl">👨‍💻</div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-foreground/80">
              I&apos;m a passionate Full Stack Engineer with a focus on Web3 and
              AI technologies. I love building blockchain applications and
              working with cutting-edge AI models to create innovative
              solutions.
            </p>

            <p className="text-lg text-foreground/80">
              My journey in tech has taken me from managing IT infrastructure to
              developing modern web applications using smart contracts. I
              believe in creating products that make a real difference.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Years Experience", value: "5+" },
                { label: "Mainnet Smart Contracts", value: "15+" },
                { label: "On-Chain Transactions", value: "1000+" },
                { label: "Active Projects", value: "2+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg text-center hover:border-[var(--accent)] transition-all"
                >
                  <div className="text-3xl font-bold text-[var(--accent)]">
                    {stat.value}
                  </div>
                  <div className="text-sm text-foreground/60 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/Smith_Cavan_Resume.pdf"
              download="Cavan_Smith_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-all font-medium shadow-lg hover:shadow-xl hover:scale-105 mt-6"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
