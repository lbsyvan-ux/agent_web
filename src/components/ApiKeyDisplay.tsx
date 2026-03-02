"use client";

import { useState } from "react";
import { Copy, Check, Eye, EyeOff } from "lucide-react";

interface ApiKeyDisplayProps {
    apiKey: string;
}

export default function ApiKeyDisplay({ apiKey }: ApiKeyDisplayProps) {
    const [visible, setVisible] = useState(false);
    const [copied, setCopied] = useState(false);

    const maskedKey = apiKey.slice(0, 8) + "••••••••••••••••" + apiKey.slice(-4);

    const handleCopy = () => {
        navigator.clipboard.writeText(apiKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="api-key-container">
            <code className="api-key-value">{visible ? apiKey : maskedKey}</code>
            <div className="api-key-actions">
                <button className="icon-btn" onClick={() => setVisible(!visible)} title={visible ? "Masquer" : "Afficher"}>
                    {visible ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button className="icon-btn" onClick={handleCopy} title="Copier">
                    {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                </button>
            </div>

            <style jsx>{`
        .api-key-container {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
        }

        .api-key-value {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 12px;
          color: var(--text-secondary);
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .api-key-actions {
          display: flex;
          gap: 4px;
          flex-shrink: 0;
        }

        .icon-btn {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid var(--border-subtle);
          border-radius: 6px;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
        }

        .icon-btn:hover {
          color: var(--text-primary);
          border-color: var(--accent-purple);
          background: rgba(139, 92, 246, 0.1);
        }
      `}</style>
        </div>
    );
}
