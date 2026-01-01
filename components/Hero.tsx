"use client";

import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950" />
      
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-zinc-300">The Complete AI-Powered Platform</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
          Everything<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">LLM</span>
        </h1>

        <p className="text-xl sm:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          The ultimate AI platform combining document editing, RAG chat, CRM, automation, and 20+ integrated feature sets for enterprise-grade workflows.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 shadow-lg shadow-purple-500/25">
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-zinc-800/50 hover:bg-zinc-800 text-white rounded-lg font-semibold transition-all duration-200 border border-zinc-700/50 backdrop-blur-sm">
            View Documentation
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">25+</div>
            <div className="text-sm text-zinc-400">LLM Providers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">311+</div>
            <div className="text-sm text-zinc-400">MCP Servers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">10+</div>
            <div className="text-sm text-zinc-400">Vector Databases</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">20</div>
            <div className="text-sm text-zinc-400">Feature Categories</div>
          </div>
        </div>
      </div>
    </section>
  );
}
