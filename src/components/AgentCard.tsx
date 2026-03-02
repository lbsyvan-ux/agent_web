"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Agent } from "@/data/agents";

interface AgentCardProps {
    agent: Agent;
    index: number;
}

export default function AgentCard({ agent, index }: AgentCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Link href={`/agent/${agent.slug}`} className="agent-card-link">
                <div className="agent-card glass-card">
                    <div className="card-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${agent.color}20 0%, transparent 60%)` }} />

                    <div className="card-header">
                        <div className="card-icon" style={{ background: `${agent.color}18`, borderColor: `${agent.color}30` }}>
                            <span>{agent.icon}</span>
                        </div>
                        <div className="card-price">
                            <span className="price-amount">{agent.price}€</span>
                            <span className="price-period">/mois</span>
                        </div>
                    </div>

                    <h3 className="card-name">{agent.name}</h3>
                    <p className="card-role" style={{ color: agent.color }}>{agent.role}</p>
                    <p className="card-description">{agent.description}</p>

                    <div className="card-features">
                        {agent.features.slice(0, 3).map((f, i) => (
                            <div key={i} className="card-feature-tag">
                                {f.title}
                            </div>
                        ))}
                    </div>

                    <div className="card-cta">
                        <span>Découvrir</span>
                        <ArrowRight size={16} />
                    </div>
                </div>
            </Link>

            <style jsx>{`
        .agent-card-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }

        .agent-card {
          padding: 28px;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .card-glow {
          position: absolute;
          top: -50px;
          left: 0;
          right: 0;
          height: 150px;
          pointer-events: none;
          transition: opacity 0.3s;
          opacity: 0.7;
        }

        .agent-card:hover .card-glow {
          opacity: 1;
        }

        .card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }

        .card-icon {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-md);
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }

        .card-price {
          display: flex;
          align-items: baseline;
          gap: 2px;
        }

        .price-amount {
          font-family: 'Outfit', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .price-period {
          font-size: 13px;
          color: var(--text-muted);
        }

        .card-name {
          font-size: 20px;
          margin-bottom: 4px;
          position: relative;
          z-index: 1;
        }

        .card-role {
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }

        .card-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
          flex: 1;
        }

        .card-features {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }

        .card-feature-tag {
          padding: 4px 10px;
          background: rgba(139, 92, 246, 0.08);
          border: 1px solid rgba(139, 92, 246, 0.15);
          border-radius: 100px;
          font-size: 11px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .card-cta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          color: var(--accent-purple);
          position: relative;
          z-index: 1;
          transition: gap 0.3s;
        }

        .agent-card:hover .card-cta {
          gap: 12px;
        }
      `}</style>
        </motion.div>
    );
}
