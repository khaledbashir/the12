"use client";

import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for individuals and small projects",
    features: [
      "5 AI chat conversations/day",
      "Basic document editor",
      "1 workspace",
      "Community support",
      "API access (limited)",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$49",
    period: "/month",
    description: "For growing teams and businesses",
    features: [
      "Unlimited AI conversations",
      "Advanced document features",
      "10 workspaces",
      "CRM & automation tools",
      "Priority support",
      "Full API access",
      "Custom branding",
      "All 25+ LLM providers",
    ],
    cta: "Start 14-Day Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with custom needs",
    features: [
      "Everything in Professional",
      "Unlimited workspaces",
      "SSO & advanced security",
      "Dedicated support",
      "Custom deployment",
      "SLA guarantees",
      "Advanced compliance",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Choose the plan that fits your needs. Scale as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl ${
                plan.highlighted
                  ? "bg-gradient-to-b from-purple-500/10 to-blue-500/10 border-2 border-purple-500/50 shadow-2xl shadow-purple-500/20"
                  : "bg-zinc-900/50 border border-zinc-800/50"
              } p-8 backdrop-blur-sm`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-zinc-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-white">{plan.price}</span>
                {plan.period && (
                  <span className="text-zinc-400 ml-2">{plan.period}</span>
                )}
              </div>

              <button
                className={`w-full py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 mb-8 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg shadow-purple-500/25"
                    : "bg-zinc-800/50 hover:bg-zinc-800 text-white border border-zinc-700/50"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-5 h-5" />
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-zinc-400">
            All plans include access to our core features. No hidden fees.
          </p>
        </div>
      </div>
    </section>
  );
}
