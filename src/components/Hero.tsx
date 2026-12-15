"use client";

import Image from "next/image";
import images from "@/assets";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 animate-fade-in">
            <span className="inline-block px-4 py-2 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-sm font-medium border border-[var(--accent)]/20">
              👋 Welcome to my portfolio
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-[var(--accent)] to-purple-500 bg-clip-text text-transparent">
              Cavan Smith
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/70 mb-8 animate-fade-in-up animation-delay-200">
            Full Stack Engineer | Web3 Developer | AI/ML Specialist
          </p>

          <p className="text-lg text-foreground/60 mb-12 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            I&apos;m a Full Stack Engineer who&apos;s passionate about
            building decentralized apps, generative AI tools, and new
            infrastructure. I have a proven record of working for startups
            and large companies. I care just as much about the people I
            build for as the code itself.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <a
              href="#projects"
              className="px-8 py-4 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-all font-medium shadow-lg hover:shadow-xl hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border-2 border-[var(--accent)] text-[var(--accent)] rounded-lg hover:bg-[var(--accent)] hover:text-white transition-all font-medium"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-16 flex justify-center gap-6 animate-fade-in-up animation-delay-500">
            {[
              {
                name: "GitHub",
                icon: images.githubInverseIcon,
                url: "https://www.github.com/N0repi",
              },
              {
                name: "LinkedIn",
                icon: images.linkedinIcon,
                url: "https://www.linkedin.com/in/cavan-smith-aa17611b7",
              },
              {
                name: "CivitAI",
                icon: images.civitaiIcon,
                url: "https://civitai.com/user/Norepi",
              },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent)] transition-all hover:scale-110 shadow-sm"
                aria-label={social.name}
              >
                <Image
                  src={social.icon}
                  alt={`${social.name} icon`}
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
    </section>
  );
}
