"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Bot, LayoutDashboard, CreditCard, Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
    { href: "/", label: "Catalogue", icon: Bot },
    { href: "/dashboard", label: "Mes Agents", icon: LayoutDashboard },
    { href: "/credits", label: "Crédits", icon: CreditCard },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <>
            {/* Mobile toggle */}
            <button
                className="mobile-menu-btn"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
            >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Overlay */}
            {mobileOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
                {/* Logo */}
                <Link href="/" className="sidebar-logo" onClick={() => setMobileOpen(false)}>
                    <div className="logo-icon">
                        <Bot size={24} />
                    </div>
                    <div className="logo-text">
                        <span className="logo-name">OpenClaw</span>
                        <span className="logo-subtitle">AI Agents</span>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-item ${active ? "nav-item-active" : ""}`}
                                onClick={() => setMobileOpen(false)}
                            >
                                {active && (
                                    <motion.div
                                        className="nav-active-bg"
                                        layoutId="activeNav"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom section */}
                <div className="sidebar-bottom">
                    <div className="sidebar-credits-badge">
                        <div className="credits-dot" />
                        <span>3 750 crédits</span>
                    </div>
                </div>

                <style jsx>{`
          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            width: var(--sidebar-width);
            height: 100vh;
            background: var(--bg-sidebar);
            border-right: 1px solid var(--border-subtle);
            display: flex;
            flex-direction: column;
            padding: 24px 16px;
            z-index: 100;
            transition: transform 0.3s ease;
          }

          .sidebar-logo {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 8px 12px;
            margin-bottom: 32px;
            text-decoration: none;
          }

          .logo-icon {
            width: 40px;
            height: 40px;
            background: var(--gradient-primary);
            border-radius: var(--radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
          }

          .logo-name {
            font-family: 'Outfit', sans-serif;
            font-weight: 800;
            font-size: 20px;
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            display: block;
            line-height: 1.2;
          }

          .logo-subtitle {
            font-size: 11px;
            color: var(--text-muted);
            font-weight: 500;
            letter-spacing: 0.05em;
            text-transform: uppercase;
          }

          .sidebar-nav {
            display: flex;
            flex-direction: column;
            gap: 4px;
            flex: 1;
          }

          .nav-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            border-radius: var(--radius-md);
            color: var(--text-secondary);
            font-weight: 500;
            font-size: 14px;
            transition: var(--transition);
            position: relative;
            text-decoration: none;
          }

          .nav-item:hover {
            color: var(--text-primary);
            background: rgba(139, 92, 246, 0.05);
          }

          .nav-item-active {
            color: var(--text-primary);
          }

          .nav-active-bg {
            position: absolute;
            inset: 0;
            background: rgba(139, 92, 246, 0.1);
            border: 1px solid rgba(139, 92, 246, 0.2);
            border-radius: var(--radius-md);
            z-index: -1;
          }

          .sidebar-bottom {
            padding-top: 16px;
            border-top: 1px solid var(--border-subtle);
          }

          .sidebar-credits-badge {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 16px;
            background: rgba(16, 185, 129, 0.08);
            border: 1px solid rgba(16, 185, 129, 0.2);
            border-radius: var(--radius-md);
            font-size: 13px;
            font-weight: 600;
            color: #10b981;
          }

          .credits-dot {
            width: 8px;
            height: 8px;
            background: #10b981;
            border-radius: 50%;
            animation: pulse-glow 2s ease infinite;
          }

          .mobile-menu-btn {
            display: none;
            position: fixed;
            top: 16px;
            left: 16px;
            z-index: 200;
            width: 44px;
            height: 44px;
            background: var(--bg-card);
            border: 1px solid var(--border-card);
            border-radius: var(--radius-md);
            color: var(--text-primary);
            align-items: center;
            justify-content: center;
          }

          .sidebar-overlay {
            display: none;
          }

          @media (max-width: 1024px) {
            .sidebar {
              transform: translateX(-100%);
            }

            .sidebar-open {
              transform: translateX(0);
            }

            .mobile-menu-btn {
              display: flex;
            }

            .sidebar-overlay {
              display: block;
              position: fixed;
              inset: 0;
              background: rgba(0, 0, 0, 0.5);
              z-index: 99;
            }
          }
        `}</style>
            </aside>
        </>
    );
}
