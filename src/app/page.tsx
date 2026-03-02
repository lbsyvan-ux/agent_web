"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Globe } from "lucide-react";
import AgentCard from "@/components/AgentCard";
import { agents } from "@/data/agents";

export default function HomePage() {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-content"
        >
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Nouvelle génération d&apos;agents IA</span>
          </div>

          <h1 className="hero-title">
            Vos agents IA
            <br />
            <span className="hero-gradient">prêts à travailler</span>
          </h1>

          <p className="hero-subtitle">
            Déployez des agents IA spécialisés par métier en quelques clics.
            Chaque agent est hébergé sur votre infrastructure dédiée avec sa propre clé API.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <Zap size={18} className="stat-icon" />
              <div>
                <span className="stat-value">6</span>
                <span className="stat-label">Métiers</span>
              </div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <Shield size={18} className="stat-icon" />
              <div>
                <span className="stat-value">Docker</span>
                <span className="stat-label">Isolé</span>
              </div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <Globe size={18} className="stat-icon" />
              <div>
                <span className="stat-value">24/7</span>
                <span className="stat-label">Disponible</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Agents Grid */}
      <section className="catalog-section">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="section-title">Choisissez votre agent</h2>
          <p className="section-subtitle">
            Chaque agent est un expert dans son domaine, prêt à être déployé sur votre infrastructure.
          </p>
        </motion.div>

        <div className="agents-grid">
          {agents.map((agent, i) => (
            <AgentCard key={agent.slug} agent={agent} index={i} />
          ))}
        </div>
      </section>

      <style jsx>{`
        .hero {
          padding: 40px 0 60px;
          position: relative;
          z-index: 1;
        }

        .hero-content {
          max-width: 640px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.25);
          border-radius: 100px;
          font-size: 13px;
          font-weight: 500;
          color: var(--accent-purple);
          margin-bottom: 24px;
        }

        .hero-title {
          font-size: clamp(36px, 5vw, 56px);
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .hero-gradient {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 32px;
          max-width: 500px;
        }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 20px 28px;
          background: var(--bg-glass);
          border: 1px solid var(--border-card);
          border-radius: var(--radius-lg);
          backdrop-filter: blur(20px);
          width: fit-content;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        :global(.stat-icon) {
          color: var(--accent-purple);
        }

        .stat-value {
          display: block;
          font-family: 'Outfit', sans-serif;
          font-size: 18px;
          font-weight: 700;
          line-height: 1.2;
        }

        .stat-label {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
        }

        .stat-divider {
          width: 1px;
          height: 36px;
          background: var(--border-subtle);
        }

        .catalog-section {
          position: relative;
          z-index: 1;
        }

        .section-title {
          font-size: 28px;
          margin-bottom: 8px;
        }

        .section-subtitle {
          font-size: 15px;
          color: var(--text-secondary);
          margin-bottom: 32px;
        }
      `}</style>
    </div>
  );
}
