"use client";

import { useState } from "react";
import Image from "next/image";
import images from "@/assets";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        from_name: "Portfolio Contact Form",
      }),
    });

    const result = await response.json();

    if (result.success) {
      setSubmitStatus({
        type: "success",
        message: "Thank you for your message! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      setSubmitStatus({
        type: "error",
        message:
          "Oops! Something went wrong. Please try again or email me directly.",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[var(--card-bg)]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get In <span className="text-[var(--accent)]">Touch</span>
        </h2>
        <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-8"></div>

        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Have a project in mind or just want to chat? Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {[
                  {
                    icon: "📧",
                    label: "Email",
                    value: "sonatasquid@proton.me",
                    link: "mailto:sonatasquid@proton.me",
                  },
                  {
                    icon: "📍",
                    label: "Location",
                    value: "United States",
                    link: "#",
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.link}
                    className="flex items-center gap-4 p-4 bg-background border border-[var(--card-border)] rounded-lg hover:border-[var(--accent)] hover:shadow-lg transition-all group"
                  >
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <div className="text-sm text-foreground/60">
                        {item.label}
                      </div>
                      <div className="font-medium group-hover:text-[var(--accent)] transition-colors">
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Follow Me</h3>
              <div className="flex gap-4">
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
                    name: "wispi",
                    icon: images.wispiIcon,
                    url: "https://www.wispi.art",
                  },
                  {
                    name: "Humble Donations",
                    icon: images.humbleDonationsIcon,
                    url: "https://www.humbledonations.com",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 flex items-center justify-center rounded-full bg-background border border-[var(--card-border)] hover:border-[var(--accent)] transition-all hover:scale-110 shadow-sm overflow-hidden"
                    aria-label={social.name}
                  >
                    <Image
                      src={social.icon}
                      alt={`${social.name} icon`}
                      width={28}
                      height={28}
                      className="w-7 h-7 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-[var(--card-border)] rounded-lg focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-[var(--card-border)] rounded-lg focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-[var(--card-border)] rounded-lg focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                placeholder="Project Inquiry"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-[var(--card-border)] rounded-lg focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Status Messages */}
            {submitStatus.type && (
              <div
                className={`p-4 rounded-lg ${
                  submitStatus.type === "success"
                    ? "bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400"
                    : "bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full px-8 py-4 bg-[var(--accent)] text-white rounded-lg transition-all font-medium shadow-lg ${
                isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[var(--accent-hover)] hover:shadow-xl hover:scale-105"
              }`}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
