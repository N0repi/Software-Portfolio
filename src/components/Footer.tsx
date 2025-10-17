export default function Footer() {
  return (
    <footer className="bg-background border-t border-[var(--card-border)] py-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <div className="text-xl font-bold font-mono mb-2">
              <span className="text-[var(--accent)]">&lt;</span>
              Norepi
              <span className="text-[var(--accent)]">/&gt;</span>
            </div>
            <p className="text-sm text-foreground/60">
              Building the future, one line of code at a time.
            </p>
          </div>

          <div className="flex gap-6">
            {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-foreground/70 hover:text-[var(--accent)] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--card-border)] text-center text-sm text-foreground/60">
          <p>
            © {new Date().getFullYear()} Cavan Smith. All rights reserved. Built
            with <span className="text-[var(--accent)]">❤️</span> and Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
