"use client";

import { useState } from "react";
import Image from "next/image";
import images from "@/assets";

const projects = [
  {
    id: 9,
    title: "Daji Mobile Detailing",
    role: "Chief Technology Officer (CTO)",
    description:
      "Leading technology strategy for a mobile car detailing company: the company website, CI/CD pipelines, VoIP operations, booking systems, payment infrastructure, and marketing analytics.",
    tech: [
      "CI/CD",
      "VoIP",
      "Acuity Scheduling",
      "Google Ads",
      "Payment Processing",
      "CRM",
    ],
    category: ["fullstack", "infrastructure"],
    image: images.dajiIcon,
    link: "https://www.dajimobiledetailing.com/",
    highlights: [
      "Manage development of the car detailing website, CI/CD pipelines, VoIP operations, and Acuity booking system.",
      "Full stack developed a partner program for Cushman & Wakefield offering discounted car washes, coating, and detailing for partner employees.",
      "Manage Google Ads and Search campaigns, and analytics.",
      "Managing payment portal and dynamic pricing.",
      "Building a from-scratch CRM.",
    ],
  },
  {
    id: 1,
    title: "Infertility Portal",
    role: "Full Stack Engineer",
    description:
      "Built and maintained Zoho CRM integration for IVF donor workflows; developed a Vite web app that mirrors and extends Zoho data with Supabase sync, webhooks, multi-tenant architecture, and advanced search (Fuse.js) with tenant isolation.",
    tech: ["Vite", "Zoho CRM", "Supabase", "Fuse.js", "OAuth 2.0", "Mirroring"],
    category: ["fullstack"],
    image: images.stepsIcon,
    link: "https://infertilityportal.com/",
    highlights: [
      "Built and maintained a Zoho CRM integration supporting IVF egg donor and intake workflows, including REST API development, OAuth 2.0 token management, and robust search, filter, and record creation features for donor profiles.",
      "Developed web app that mirrors Zoho data, allowing further data manipulation and expanding the CRM's capabilities. The web app uses a wrapper in an iframe to smoothly integrate into clients' PHP websites.",
      "Implemented a Zoho-to-Supabase sync via webhooks to create/update/delete events and field mapping, handling multi-org tenant credentials and viewable-on-web logic.",
      "Built web application which enables advanced search (Fuse.js), status/category filters, CRUD with tenant isolation.",
      "Designed multi-tenant architecture: tenant isolation via Zoho Owner/org ID, RLS policies, and SQL migrations for tenant credentials, favorites, and portal visibility flags.",
    ],
  },
  {
    id: 2,
    title: "wispi",
    role: "Founder & Full Stack Engineer",
    description:
      "Full stack generative AI marketplace offering on-demand AI image generation and model training via Web3 payments with blockchain audit trails for IP development.",
    tech: [
      "React",
      "Next.js",
      "Docker",
      "PyTorch",
      "Redis",
      "Solidity",
      "AI/ML",
    ],
    category: ["web3", "AI"],
    image: images.wispiIcon,
    link: "https://www.wispi.art",
    highlights: [
      "Built a generative AI image application with customAI model training pipeline",
      "Intellectual property tracking and enforcement for AI image generation",
      "Built Redis CI/CD pipeline reducing GPU costs by 70% of market price",
      "Created custom Docker pipelines for AI PyTorch applications",
      "Implemented encrypted web-based file system",
      "Designed tiered B2C/B2B pricing with Stripe integration",
    ],
  },
  {
    id: 3,
    title: "Humble Donations",
    role: "Full Stack Engineer",
    description:
      "Novel Web3 crowdfunding protocol writing webpage metadata to blockchain. Cross-chain decentralized application with automated liquidity and custom ERC-20 staking.",
    tech: ["React", "Solidity", "The Graph", "AWS Lambda", "Arbitrum"],
    category: ["web3"],
    image: images.humbleDonationsIcon,
    link: "https://www.humbledonations.com",
    highlights: [
      "15+ Solidity smart contracts passing multiple audits",
      "1000+ on-chain transactions with zero downtime",
      "Fully client-side app using The Graph for indexing",
      "Cross-chain across 2 EVM networks",
    ],
  },
  {
    id: 4,
    title: "Mirror Mii",
    role: "AI Engineer",
    description:
      "Integrated large-vision-model pipelines to enhance LLM agent accuracy. Presented product at TechCrunch Disrupt to 150+ attendees.",
    tech: ["Python", "LVM", "AI/ML", "PyTorch"],
    category: ["AI"],
    image: images.mirrorMiiIcon,
    link: "https://www.mirror-mii.com/",
    highlights: [
      "Boosted LLM agent accuracy by 10%",
      "Integrated large vision model pipelines",
      "TechCrunch Disrupt presentation",
    ],
  },

  {
    id: 5,
    title: "Uniswap V3 Deployment on Sonic",
    role: "Blockchain Infrastructure Engineer",
    description:
      "First person to deploy Uniswap V3 contracts on the Sonic testnet, providing pivotal DeFi infrastructure to the network. Forked and adapted deployment scripts for Sonic compatibility.",
    tech: ["Solidity", "TypeScript", "Hardhat", "Uniswap V3", "Sonic"],
    category: ["web3"],
    image: images.uniswapIcon,
    link: "https://github.com/N0repi/deploy-v3",
    highlights: [
      "First Uniswap V3 deployment on Sonic testnet",
      "Deployed 12+ core DeFi contracts including Factory, Router, and NFT Position Manager",
      "Created CLI deployment tool for Sonic network",
      "Provided essential infrastructure for Sonic DeFi ecosystem",
    ],
  },
  {
    id: 6,
    title: "Blockchain Payment Processors",
    role: "Smart Contract Developer",
    description:
      "Full stack developed smart contract payment processors bridging fiat Stripe payments and cryptocurrencies for seamless Web3 transactions.",
    tech: ["Solidity", "ethers.js", "Stripe API", "Web3"],
    category: ["web3"],
    image: "💳",
    link: undefined,
    highlights: [
      "Bridged fiat and crypto payments, using secure smart contract architecture",
      "Chainlink DON & functions to verify API responses and prevent fraud",
      "Implemented Stripe integration",
    ],
  },
  {
    id: 7,
    title: "AI Model Training Pipeline",
    role: "AI/ML Engineer",
    description:
      "Created comprehensive pipelines for Stable Diffusion, LoRA model training, image generation with ControlNet, and upscaling workflows.",
    tech: ["Stable Diffusion", "LoRA", "ControlNet", "Python", "Docker", "GPU"],
    category: ["AI"],
    image: "🧠",
    link: undefined,
    highlights: [
      "Custom Docker containers for GPU servers",
      "LoRA model training pipelines",
      "Image generation & upscaling workflows",
      "Segment Anything integration",
    ],
  },
  {
    id: 8,
    title: "Law Firm IT Infrastructure",
    role: "IT Manager at Yoka & Smith, LLP",
    description:
      "Constructed and managed comprehensive legal database system and network infrastructure across multiple floors with VoIP deployment.",
    tech: ["Linux", "Networking", "VoIP", "Database Management"],
    category: ["infrastructure"],
    image: "⚙️",
    link: undefined,
    highlights: [
      "Deployed 70+ desktops, cutting setup time by 30%",
      "Reduced cloud storage space by 40%",
      "Multi-floor network deployment",
      "Legal database management system",
    ],
  },
];

const categories = ["all", "fullstack", "web3", "AI", "infrastructure"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => {
          // Handle both string and array categories
          if (Array.isArray(p.category)) {
            return p.category.includes(activeCategory);
          }
          return p.category === activeCategory;
        });

  return (
    <section id="projects" className="py-20 px-6 bg-[var(--card-bg)]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          My <span className="text-[var(--accent)]">Projects</span>
        </h2>
        <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-8"></div>

        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Here are some of my key projects showcasing expertise in Web3, AI/ML,
          and full stack development
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeCategory === category
                  ? "bg-[var(--accent)] text-white shadow-lg scale-105"
                  : "bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-background border border-[var(--card-border)] rounded-xl overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col"
            >
              <div className="h-48 bg-gradient-to-br from-[var(--accent)]/20 to-purple-500/20 flex items-center justify-center">
                {typeof project.image === "string" ? (
                  <span className="text-8xl">{project.image}</span>
                ) : (
                  <Image
                    src={project.image}
                    alt={`${project.title} icon`}
                    width={120}
                    height={120}
                    className="w-30 h-30 object-contain"
                  />
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-2">
                  <h3 className="text-xl font-bold group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--accent)] font-medium mt-1">
                    {project.role}
                  </p>
                </div>

                <p className="text-foreground/70 text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-xs font-medium border border-[var(--accent)]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="mb-4 flex-1">
                    <ul className="text-xs text-foreground/60 space-y-1">
                      {project.highlights.slice(0, 3).map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[var(--accent)] mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--accent)] hover:gap-3 transition-all font-medium mt-auto"
                  >
                    View Project <span>→</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
