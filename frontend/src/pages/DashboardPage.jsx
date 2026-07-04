import { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import ScrollReveal from "../components/ScrollReveal";
import { useAuth } from "../context/AuthContext";
import { getDashboardSummary } from "../services/dashboardServices";
import {
  MdAccountBalanceWallet,
  MdShowChart,
  MdTrendingUp,
  MdTrendingDown,
  MdPieChart,
} from "react-icons/md";

function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getDashboardSummary(user.token);
        setSummary(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.token) {
      load();
    }
  }, [user]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const statCards = summary
    ? [
        {
          label: "Total Portfolios",
          value: summary.totalPortfolios,
          icon: MdAccountBalanceWallet,
          color: "var(--accent)",
        },
        {
          label: "Total Holdings",
          value: summary.totalHoldings,
          icon: MdPieChart,
          color: "#8b5cf6",
        },
        {
          label: "Invested",
          value: `₹${Number(summary.invested).toLocaleString("en-IN")}`,
          icon: MdShowChart,
          color: "#3b82f6",
          mono: true,
        },
        {
          label: "Current Value",
          value: `₹${Number(summary.currentValue).toLocaleString("en-IN")}`,
          icon: MdTrendingUp,
          color: "#f59e0b",
          mono: true,
        },
        {
          label: "Profit / Loss",
          value: `₹${Number(summary.profitLoss).toLocaleString("en-IN")}`,
          icon: summary.profitLoss >= 0 ? MdTrendingUp : MdTrendingDown,
          color: summary.profitLoss >= 0 ? "var(--success)" : "var(--danger)",
          isProfit: summary.profitLoss >= 0,
          mono: true,
        },
      ]
    : [];

  return (
    <AppLayout>
      <AnimatedBackground variant="grid" />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "32px 36px",
          maxWidth: "1200px",
        }}
      >
        {/* Header */}
        <ScrollReveal>
          <div style={{ marginBottom: "36px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                marginBottom: "8px",
              }}
            >
              {getGreeting()},{" "}
              <span style={{ color: "var(--accent)" }}>
                {user?.name || "Investor"}
              </span>
            </h1>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "15px",
              }}
            >
              Here's your portfolio overview
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Grid */}
        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="shimmer"
                style={{ height: "120px", borderRadius: "var(--radius-lg)" }}
              />
            ))}
          </div>
        ) : (
          summary && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "16px",
              }}
            >
              {statCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <ScrollReveal key={card.label} delay={i + 1}>
                    <GlassCard
                      tilt
                      className={
                        card.label === "Profit / Loss"
                          ? card.isProfit
                            ? "glow-success"
                            : "glow-danger"
                          : ""
                      }
                      style={{ height: "100%" }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          marginBottom: "16px",
                        }}
                      >
                        <p
                          style={{
                            fontSize: "13px",
                            fontWeight: 500,
                            color: "var(--text-muted)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {card.label}
                        </p>
                        <div
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "var(--radius-sm)",
                            background: `${card.color}15`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={20} style={{ color: card.color }} />
                        </div>
                      </div>

                      <p
                        className="animate-in"
                        style={{
                          fontSize: "26px",
                          fontWeight: 700,
                          color:
                            card.label === "Profit / Loss"
                              ? card.color
                              : "var(--text-primary)",
                          fontFamily: card.mono
                            ? "var(--font-mono)"
                            : "var(--font-body)",
                          letterSpacing: "-0.5px",
                          lineHeight: 1.2,
                        }}
                      >
                        {card.value}
                      </p>
                    </GlassCard>
                  </ScrollReveal>
                );
              })}
            </div>
          )
        )}
      </div>
    </AppLayout>
  );
}

export default DashboardPage;