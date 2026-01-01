"use client";

import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Documentation", href: "#docs" },
    { name: "API Reference", href: "#api" },
    { name: "Changelog", href: "#changelog" },
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Blog", href: "#blog" },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact" },
  ],
  resources: [
    { name: "Community", href: "#community" },
    { name: "Tutorials", href: "#tutorials" },
    { name: "Support", href: "#support" },
    { name: "Status", href: "#status" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Terms of Service", href: "#terms" },
    { name: "Security", href: "#security" },
    { name: "GDPR", href: "#gdpr" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-zinc-950 border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">
              Everything<span className="text-purple-400">LLM</span>
            </h3>
            <p className="text-zinc-400 mb-4">
              The complete AI-powered platform for modern workflows.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <Github className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="p-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <Twitter className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="p-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <Linkedin className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="p-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <Mail className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-sm">
              © 2024 EverythingLLM. All rights reserved.
            </p>
            <p className="text-zinc-400 text-sm">
              Built with Next.js, Tailwind CSS, and ❤️
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
