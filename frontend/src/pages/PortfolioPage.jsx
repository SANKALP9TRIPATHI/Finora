import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getPortfolios,
  createPortfolio,
  deletePortfolio,
} from "../services/portfolioService";
import { useAuth } from "../context/AuthContext";
import AppLayout from "../components/AppLayout";
import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import ScrollReveal from "../components/ScrollReveal";
import {
  MdAdd,
  MdArrowForward,
  MdDelete,
  MdAccountBalanceWallet,
} from "react-icons/md";

function PortfolioPage() {
  const { user } = useAuth();
  const [portfolios, setPortfolios] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const loadPortfolios = async () => {
    try {
      const data = await getPortfolios(user.token);
      setPortfolios(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolios();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);

    try {
      await createPortfolio({ name }, user.token);
      setName("");
      loadPortfolios();
    } catch (error) {
      console.error(error);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePortfolio(id, user.token);
      loadPortfolios();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AppLayout>
      <AnimatedBackground variant="waves" />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "32px 36px",
          maxWidth: "900px",
        }}
      >
        {/* Header */}
        <ScrollReveal>
          <div style={{ marginBottom: "32px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                marginBottom: "8px",
              }}
            >
              My Portfolios
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
              Create and manage your investment portfolios
            </p>
          </div>
        </ScrollReveal>

        {/* Create Form */}
        <ScrollReveal delay={1}>
          <form
            onSubmit={handleCreate}
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "32px",
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="New portfolio name..."
              className="input"
              style={{ flex: 1 }}
            />
            <button
              type="submit"
              disabled={creating}
              className="btn btn-accent"
              style={{ whiteSpace: "nowrap" }}
            >
              <MdAdd size={18} />
              {creating ? "Creating..." : "Create"}
            </button>
          </form>
        </ScrollReveal>

        {/* Portfolio List */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="shimmer"
                style={{ height: "80px", borderRadius: "var(--radius-lg)" }}
              />
            ))}
          </div>
        ) : portfolios.length === 0 ? (
          <ScrollReveal delay={2}>
            <GlassCard
              style={{
                textAlign: "center",
                padding: "60px 24px",
              }}
            >
              <MdAccountBalanceWallet
                size={48}
                style={{ color: "var(--text-muted)", marginBottom: "16px" }}
              />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  marginBottom: "8px",
                }}
              >
                No portfolios yet
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                Create your first portfolio to start tracking investments
              </p>
            </GlassCard>
          </ScrollReveal>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {portfolios.map((portfolio, i) => (
              <ScrollReveal key={portfolio._id} delay={i + 2}>
                <GlassCard
                  tilt
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "var(--radius-sm)",
                        background: "var(--accent-glow)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <MdAccountBalanceWallet
                        size={20}
                        style={{ color: "var(--accent)" }}
                      />
                    </div>

                    <Link
                      to={`/portfolios/${portfolio._id}`}
                      style={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      {portfolio.name}
                      <MdArrowForward
                        size={16}
                        style={{
                          color: "var(--accent)",
                          opacity: 0.6,
                          transition: "opacity 0.2s, transform 0.2s",
                        }}
                      />
                    </Link>
                  </div>

                  <button
                    onClick={() => handleDelete(portfolio._id)}
                    className="btn btn-danger btn-sm"
                  >
                    <MdDelete size={16} />
                    Delete
                  </button>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default PortfolioPage;