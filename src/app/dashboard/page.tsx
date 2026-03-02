"use client";

import { motion } from "framer-motion";
import { Bot, Key, Activity } from "lucide-react";
import { purchasedAgents } from "@/data/mockDashboard";
import ApiKeyDisplay from "@/components/ApiKeyDisplay";
import DeploymentProgress from "@/components/DeploymentProgress";
import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="page-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="dashboard-header">
                    <div>
                        <h1 className="page-title">Mes Agents</h1>
                        <p className="page-subtitle">Gérez vos agents IA déployés et suivez leur utilisation.</p>
                    </div>
                    <Link href="/" className="btn-primary">
                        <Bot size={18} />
                        Ajouter un agent
                    </Link>
                </div>

                <div className="agents-list">
                    {purchasedAgents.map((agent, i) => (
                        <motion.div
                            key={agent.id}
                            className="dashboard-agent-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            style={{ "--agent-color": agent.color } as React.CSSProperties}
                        >
                            <div className="agent-card-top">
                                <div className="agent-card-left">
                                    <div className="agent-icon-wrapper" style={{ background: `${agent.color}18`, borderColor: `${agent.color}30` }}>
                                        <span>{agent.icon}</span>
                                    </div>
                                    <div>
                                        <h3 className="agent-name">{agent.name}</h3>
                                        <p className="agent-role" style={{ color: agent.color }}>{agent.role}</p>
                                    </div>
                                </div>
                                <span className={`badge badge-${agent.status === "active" ? "active" : agent.status === "deploying" ? "deploying" : "stopped"}`}>
                                    {agent.status === "active" ? "Actif" : agent.status === "deploying" ? "Déploiement..." : "Arrêté"}
                                </span>
                            </div>

                            {/* API Key */}
                            <div className="agent-section">
                                <div className="section-label">
                                    <Key size={14} />
                                    <span>Clé API</span>
                                </div>
                                <ApiKeyDisplay apiKey={agent.apiKey} />
                            </div>

                            {/* Credits usage */}
                            {agent.status === "active" && (
                                <div className="agent-section">
                                    <div className="section-label">
                                        <Activity size={14} />
                                        <span>Utilisation des crédits</span>
                                    </div>
                                    <div className="credits-usage">
                                        <div className="progress-bar-container">
                                            <div
                                                className="progress-bar-fill"
                                                style={{
                                                    width: `${(agent.creditsUsed / agent.creditsTotal) * 100}%`,
                                                    background: `linear-gradient(90deg, ${agent.color}, ${agent.color}aa)`,
                                                }}
                                            />
                                        </div>
                                        <div className="credits-labels">
                                            <span>{agent.creditsUsed.toLocaleString()} utilisés</span>
                                            <span>{agent.creditsTotal.toLocaleString()} total</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Deployment progress */}
                            {agent.status === "deploying" && (
                                <div className="agent-section">
                                    <DeploymentProgress
                                        currentStep={agent.deployStep}
                                        agentName={agent.name}
                                        color={agent.color}
                                        simulate={true}
                                    />
                                </div>
                            )}

                            <div className="agent-meta">
                                <span>Acheté le {new Date(agent.purchasedAt).toLocaleDateString("fr-FR")}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {purchasedAgents.length === 0 && (
                    <div className="empty-state">
                        <Bot size={48} />
                        <h3>Aucun agent</h3>
                        <p>Vous n&apos;avez pas encore d&apos;agent. Parcourez le catalogue pour en ajouter un.</p>
                        <Link href="/" className="btn-primary">
                            Voir le catalogue
                        </Link>
                    </div>
                )}
            </motion.div>

            <style jsx>{`
        .dashboard-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 32px;
          gap: 16px;
          flex-wrap: wrap;
        }

        .page-title {
          font-size: 28px;
          margin-bottom: 6px;
        }

        .page-subtitle {
          font-size: 15px;
          color: var(--text-secondary);
        }

        .agents-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .dashboard-agent-card {
          padding: 28px;
        }

        .dashboard-agent-card:hover {
          transform: none;
        }

        .agent-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .agent-card-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .agent-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }

        .agent-name {
          font-size: 18px;
        }

        .agent-role {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .agent-section {
          margin-bottom: 20px;
        }

        .section-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 8px;
        }

        .credits-usage {
          padding: 4px 0;
        }

        .credits-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
          font-size: 12px;
          color: var(--text-muted);
        }

        .agent-meta {
          padding-top: 16px;
          border-top: 1px solid var(--border-subtle);
          font-size: 12px;
          color: var(--text-muted);
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
          color: var(--text-muted);
        }

        .empty-state h3 {
          margin: 16px 0 8px;
          color: var(--text-primary);
        }

        .empty-state p {
          margin-bottom: 24px;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        @media (max-width: 600px) {
          .agent-card-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>
        </div>
    );
}
