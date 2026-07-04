import { useEffect, useState } from "react";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from "../services/watchlistServices";
import { useAuth } from "../context/AuthContext";
import AppLayout from "../components/AppLayout";
import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import ScrollReveal from "../components/ScrollReveal";
import { toast } from "react-toastify";
import {
  MdAdd,
  MdDelete,
  MdVisibility,
  MdTrendingUp,
  MdTrendingDown,
  MdSearch,
} from "react-icons/md";

function WatchlistPage() {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState([]);
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const loadWatchlist = async () => {
    try {
      const data = await getWatchlist(user.token);
      setWatchlist(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.token) {
      loadWatchlist();
    }
  }, [user]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!symbol.trim()) return;
    setAdding(true);

    try {
      await addToWatchlist(symbol.toUpperCase(), user.token);
      setSymbol("");
      await loadWatchlist();
      toast.success("Added to watchlist");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add symbol");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeFromWatchlist(id, user.token);
      await loadWatchlist();
      toast.success("Removed from watchlist");
    } catch (error) {
      toast.error("Failed to remove symbol");
    }
  };

  return (
    <AppLayout>
      <AnimatedBackground variant="ticker" />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "32px 36px",
          maxWidth: "1000px",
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
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <MdVisibility style={{ color: "var(--accent)" }} />
              Watchlist
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
              Track live prices for your favorite assets
            </p>
          </div>
        </ScrollReveal>

        {/* Add Form */}
        <ScrollReveal delay={1}>
          <GlassCard style={{ marginBottom: "32px" }}>
            <form
              onSubmit={handleAdd}
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "center",
              }}
            >
              <div style={{ position: "relative", flex: 1 }}>
                <MdSearch
                  size={20}
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--text-muted)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                  placeholder="Enter symbol (e.g. AAPL, TSLA)"
                  className="input"
                  style={{
                    paddingLeft: "42px",
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={adding}
                className="btn btn-accent"
                style={{ whiteSpace: "nowrap", padding: "12px 24px" }}
              >
                <MdAdd size={18} />
                {adding ? "Adding..." : "Add to Watchlist"}
              </button>
            </form>
          </GlassCard>
        </ScrollReveal>

        {/* Watchlist Table */}
        <ScrollReveal delay={2}>
          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="shimmer"
                  style={{ height: "64px", borderRadius: "var(--radius-md)" }}
                />
              ))}
            </div>
          ) : watchlist.length === 0 ? (
            <GlassCard
              style={{
                textAlign: "center",
                padding: "60px 24px",
              }}
            >
              <MdVisibility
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
                Your watchlist is empty
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                Add symbols above to start tracking them
              </p>
            </GlassCard>
          ) : (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Price</th>
                    <th>Change</th>
                    <th>% Change</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {watchlist.map((item) => {
                    const isPositive = Number(item.change) >= 0;
                    const ChangeIcon = isPositive ? MdTrendingUp : MdTrendingDown;
                    
                    return (
                      <tr key={item._id}>
                        <td>
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "var(--text-primary)",
                            }}
                          >
                            {item.symbol}
                          </span>
                        </td>
                        <td className="mono" style={{ fontSize: "15px", fontWeight: 500 }}>
                          ₹{Number(item.currentPrice).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="mono">
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              color: isPositive ? "var(--success)" : "var(--danger)",
                              fontWeight: 600,
                            }}
                          >
                            <ChangeIcon size={16} />
                            {isPositive ? "+" : ""}
                            {item.change}
                          </span>
                        </td>
                        <td>
                          <span
                            style={{
                              display: "inline-block",
                              padding: "4px 10px",
                              borderRadius: "var(--radius-sm)",
                              fontSize: "13px",
                              fontWeight: 600,
                              fontFamily: "var(--font-mono)",
                              background: isPositive ? "var(--success-glow)" : "var(--danger-glow)",
                              color: isPositive ? "var(--success)" : "var(--danger)",
                            }}
                          >
                            {isPositive ? "+" : ""}{item.percentChange}%
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="btn btn-ghost btn-sm"
                            style={{
                              color: "var(--danger)",
                              borderColor: "transparent",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "var(--danger-glow)";
                              e.currentTarget.style.borderColor = "var(--danger)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.borderColor = "transparent";
                            }}
                          >
                            <MdDelete size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </ScrollReveal>
      </div>
    </AppLayout>
  );
}

export default WatchlistPage;