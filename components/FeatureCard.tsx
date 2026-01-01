"use client";

import { useState } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  icon: LucideIcon;
  description: string;
  features: string[];
}

export function FeatureCard({ title, icon: Icon, description, features }: FeatureCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-zinc-800/50 rounded-lg group-hover:bg-purple-500/10 transition-colors duration-300">
            <Icon className="w-6 h-6 text-purple-400" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm mb-4">{description}</p>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm font-semibold"
        >
          {isExpanded ? "Show less" : "Show features"}
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-zinc-800/50">
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-zinc-300">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
