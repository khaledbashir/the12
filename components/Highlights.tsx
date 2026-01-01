"use client";

import { Zap, Lock, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance with real-time AI responses and seamless document editing",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-grade encryption, SSO, GDPR compliance, and comprehensive audit logging",
  },
  {
    icon: Rocket,
    title: "Easy Deployment",
    description: "Deploy anywhere - cloud, self-hosted, or hybrid with Docker and Kubernetes support",
  },
  {
    icon: Users,
    title: "Collaborative",
    description: "Built for teams with multi-tenant architecture and real-time collaboration",
  },
];

export function Highlights() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Why Choose EverythingLLM?
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Built for enterprise scale with developer-friendly tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-8 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300">
                <div className="mb-4">
                  <highlight.icon className="w-12 h-12 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {highlight.title}
                </h3>
                <p className="text-zinc-400">
                  {highlight.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">99.9%</div>
              <div className="text-zinc-400">Uptime SLA</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">&lt;100ms</div>
              <div className="text-zinc-400">API Response Time</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-zinc-400">Enterprise Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
