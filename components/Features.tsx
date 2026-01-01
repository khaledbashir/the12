"use client";

import { useState } from "react";
import { FeatureCard } from "./FeatureCard";
import {
  FileText,
  MessageSquare,
  FileDown,
  Users,
  Workflow,
  Brain,
  Building2,
  Briefcase,
  Share2,
  Code,
  Terminal,
  Variable,
  Package,
  Clock,
  Globe,
  Chrome,
  Key,
  Shield,
  Cloud,
  ToggleLeft,
} from "lucide-react";

const featureCategories = [
  {
    id: 1,
    title: "Document Editor Features",
    icon: FileText,
    description: "Advanced document editing with AI-powered capabilities",
    features: [
      "BlockSuite integration for modern editing experience",
      "Custom blocks with extensible architecture",
      "AI-powered content generation and suggestions",
      "Pre-built templates for common document types",
      "Multi-scope generator for flexible content creation",
    ],
  },
  {
    id: 2,
    title: "AI Chat & RAG Features",
    icon: MessageSquare,
    description: "Intelligent chat system with retrieval-augmented generation",
    features: [
      "Real-time chat system with streaming responses",
      "Document context integration for accurate answers",
      "Smart actions and automated workflows",
      "Rate card system for usage tracking",
      "Multi-model support for diverse use cases",
    ],
  },
  {
    id: 3,
    title: "PDF & Document Export",
    icon: FileDown,
    description: "Professional document generation and export capabilities",
    features: [
      "High-quality PDF generation with custom styling",
      "Template system for consistent branding",
      "Multiple export formats (PDF, DOCX, HTML)",
      "Asset handling and embedding",
      "Batch export for multiple documents",
    ],
  },
  {
    id: 4,
    title: "CRM System",
    icon: Users,
    description: "Complete customer relationship management solution",
    features: [
      "Visual pipeline management with drag-and-drop",
      "Customizable deal cards and stages",
      "Automation rules for workflow efficiency",
      "Contact and account management",
      "Sales analytics and reporting",
    ],
  },
  {
    id: 5,
    title: "Automation & Workflows",
    icon: Workflow,
    description: "Powerful automation tools for streamlined operations",
    features: [
      "Visual agent builder for no-code automation",
      "n8n integration for advanced workflows",
      "Webhook support for external integrations",
      "Scheduled tasks and triggers",
      "Custom automation rules and conditions",
    ],
  },
  {
    id: 6,
    title: "AI Model Integration",
    icon: Brain,
    description: "Comprehensive AI infrastructure with extensive provider support",
    features: [
      "25+ LLM providers (OpenAI, Anthropic, Google, etc.)",
      "10+ vector databases for embeddings",
      "311+ MCP servers for extended capabilities",
      "Integration vault for secure credential management",
      "Custom model deployment options",
    ],
  },
  {
    id: 7,
    title: "Multi-Tenant & User Management",
    icon: Building2,
    description: "Enterprise-grade user and organization management",
    features: [
      "Organization hierarchy and management",
      "Role-based access control (RBAC)",
      "Feature flags per organization",
      "User invitation system",
      "Custom plan assignments",
    ],
  },
  {
    id: 8,
    title: "Workspace Features",
    icon: Briefcase,
    description: "Flexible workspace configuration and customization",
    features: [
      "Multiple workspace types (personal, team, enterprise)",
      "Customizable workspace settings",
      "AI configuration per workspace",
      "Proposal mode for client presentations",
      "Custom branding and white-labeling",
    ],
  },
  {
    id: 9,
    title: "Public Proposal System",
    icon: Share2,
    description: "Professional proposal generation and sharing",
    features: [
      "Public proposal links with custom URLs",
      "Digital signature collection",
      "Client interaction tracking",
      "Approval workflows",
      "Version history and revisions",
    ],
  },
  {
    id: 10,
    title: "Embed Widget",
    icon: Code,
    description: "Embeddable widgets for external integration",
    features: [
      "Customizable embed widgets for websites",
      "Pipeline integration for lead capture",
      "White-label options",
      "Responsive design for all devices",
      "Analytics and tracking",
    ],
  },
  {
    id: 11,
    title: "Slash Commands System",
    icon: Terminal,
    description: "Powerful command interface for quick actions",
    features: [
      "Built-in slash commands for common tasks",
      "Custom command creation",
      "Context-aware suggestions",
      "Keyboard shortcuts integration",
      "Command history and favorites",
    ],
  },
  {
    id: 12,
    title: "System Prompt Variables",
    icon: Variable,
    description: "Dynamic variables for flexible prompt engineering",
    features: [
      "Pre-defined system variables",
      "Custom variable creation",
      "Context injection",
      "Variable templates",
      "Real-time variable substitution",
    ],
  },
  {
    id: 13,
    title: "Code Artifacts",
    icon: Package,
    description: "Code generation and artifact management",
    features: [
      "Interactive code generation",
      "Multiple language support",
      "Code execution environments",
      "Version control for artifacts",
      "Sharing and collaboration",
    ],
  },
  {
    id: 14,
    title: "Prompt History",
    icon: Clock,
    description: "Complete history and versioning of prompts",
    features: [
      "Full prompt history tracking",
      "Search and filter capabilities",
      "Favorite prompts",
      "Prompt templates from history",
      "Export and import functionality",
    ],
  },
  {
    id: 15,
    title: "Community Hub",
    icon: Globe,
    description: "Share and discover community-created content",
    features: [
      "Share prompts, templates, and workflows",
      "Multiple item types (prompts, agents, templates)",
      "Community ratings and reviews",
      "Discovery and search",
      "Import community content",
    ],
  },
  {
    id: 16,
    title: "Browser Extension",
    icon: Chrome,
    description: "Browser integration for seamless workflow",
    features: [
      "Chrome and Firefox support",
      "Context menu integration",
      "Quick access to AI features",
      "Page content extraction",
      "Save to workspace functionality",
    ],
  },
  {
    id: 17,
    title: "API Access",
    icon: Key,
    description: "Comprehensive REST API for developers",
    features: [
      "Full REST API access",
      "API key management",
      "Rate limiting and quotas",
      "Webhook support",
      "Comprehensive documentation",
    ],
  },
  {
    id: 18,
    title: "Security & Compliance",
    icon: Shield,
    description: "Enterprise-grade security and compliance features",
    features: [
      "Authentication (SSO, OAuth, MFA)",
      "Fine-grained authorization",
      "Data encryption at rest and in transit",
      "GDPR compliance tools",
      "Audit logging and monitoring",
      "Rate limiting and DDoS protection",
    ],
  },
  {
    id: 19,
    title: "Deployment Options",
    icon: Cloud,
    description: "Flexible deployment across multiple platforms",
    features: [
      "Cloud deployment (AWS, GCP, Azure)",
      "Self-hosted options",
      "Docker and Kubernetes support",
      "Serverless deployment",
      "Infrastructure as code templates",
    ],
  },
  {
    id: 20,
    title: "Feature Toggles",
    icon: ToggleLeft,
    description: "Dynamic feature management and A/B testing",
    features: [
      "Runtime feature toggling",
      "A/B testing framework",
      "Gradual rollout capabilities",
      "User segment targeting",
      "Feature analytics",
    ],
  },
];

export function Features() {
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "enterprise" | "developer">("all");

  const filteredFeatures = featureCategories.filter((category) => {
    if (activeTab === "all") return true;
    if (activeTab === "ai") return [1, 2, 6, 11, 12, 13, 14].includes(category.id);
    if (activeTab === "enterprise") return [4, 7, 8, 18, 19, 20].includes(category.id);
    if (activeTab === "developer") return [3, 5, 10, 15, 16, 17].includes(category.id);
    return true;
  });

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Complete Feature Suite
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            20 comprehensive feature categories covering every aspect of modern AI-powered workflows
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeTab === "all"
                ? "bg-purple-500 text-white shadow-lg shadow-purple-500/25"
                : "bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 border border-zinc-700/50"
            }`}
          >
            All Features
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeTab === "ai"
                ? "bg-purple-500 text-white shadow-lg shadow-purple-500/25"
                : "bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 border border-zinc-700/50"
            }`}
          >
            AI & ML
          </button>
          <button
            onClick={() => setActiveTab("enterprise")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeTab === "enterprise"
                ? "bg-purple-500 text-white shadow-lg shadow-purple-500/25"
                : "bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 border border-zinc-700/50"
            }`}
          >
            Enterprise
          </button>
          <button
            onClick={() => setActiveTab("developer")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeTab === "developer"
                ? "bg-purple-500 text-white shadow-lg shadow-purple-500/25"
                : "bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 border border-zinc-700/50"
            }`}
          >
            Developer Tools
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatures.map((category) => (
            <FeatureCard key={category.id} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
