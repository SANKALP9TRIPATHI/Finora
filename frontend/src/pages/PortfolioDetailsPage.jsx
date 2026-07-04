import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getTransactions,
  addTransaction,
  deleteTransaction,
} from "../services/transactionService";
import {
  getPortfolioAnalytics,
  getHoldings,
} from "../services/analyticsService";
import { useAuth } from "../context/AuthContext";
import PortfolioPieChart from "../components/PortfolioPieChart";
import AppLayout from "../components/AppLayout";
import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import ScrollReveal from "../components/ScrollReveal";
import { exportPortfolioCSV } from "../utils/exportPortfolioCSV";
import { toast } from "react-toastify";
import {
  MdTrendingUp,
  MdTrendingDown,
  MdShowChart,
  MdAccountBalance,
  MdAdd,
  MdDelete,
  MdFileDownload,
  MdSearch,
  MdFilterList,
  MdSort,
  MdPercent,
} from "react-icons/md";

function PortfolioDetailsPage() {
  const { portfolioId } = useParams();
  const { user } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("DESC");
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    symbol: "",
    type: "BUY",
    quantity: "",
    price: "",
    date: "",
  });

  const loadTransactions = async () => {
    try {
      const data = await getTransactions(portfolioId, user.token);
      setTransactions(data);
    } catch (error) {
      console.error("Failed to load transactions:", error);
    }
  };

  const loadPortfolioData = async () => {
    try {
      const [analyticsData, holdingsData] = await Promise.all([
        getPortfolioAnalytics(portfolioId, user.token),
        getHoldings(portfolioId, user.token),
      ]);
      setAnalytics(analyticsData);
      setHoldings(holdingsData);
    } catch (error) {
      console.error("Failed to load portfolio data:", error);
    }
  };

  const refreshData = async () => {
    setLoading(true);
    await Promise.all([loadTransactions(), loadPortfolioData()]);
    setLoading(false);
  };

  useEffect(() => {
    if (user?.token) {
      refreshData();
    }
  }, [portfolioId, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await addTransaction(
        {
          portfolioId,
          symbol: formData.symbol.toUpperCase(),
          type: formData.type,
          quantity: Number(formData.quantity),
          price: Number(formData.price),
          date: formData.date,
        },
        user.token
      );

      setFormData({
        symbol: "",
        type: "BUY",
        quantity: "",
        price: "",
        date: "",
      });

      await refreshData();
      toast.success("Transaction added successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add transaction"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id, user.token);
      await refreshData();
      toast.success("Transaction deleted");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete transaction"
      );
    }
  };

  const filteredTransactions = [...transactions]
    .filter((tx) => {
      const matchesSymbol = tx.symbol
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesType =
        typeFilter === "ALL" ? true : tx.type === typeFilter;
      return matchesSymbol && matchesType;
    })
    .sort((a, b) => {
      if (sortOrder === "DESC") {
        return new Date(b.date) - new Date(a.date);
      }
      return new Date(a.date) - new Date(b.date);
    });

  if (loading) {
    return (
      <AppLayout>
        <div
          style={{
            position: "relative",
            zIndex: 1,
            padding: "32px 36px",
            maxWidth: "1200px",
          }}
        >
          <div className="shimmer" style={{ height: "40px", width: "250px", marginBottom: "32px", borderRadius: "var(--radius-md)" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="shimmer" style={{ height: "100px", borderRadius: "var(--radius-lg)" }} />
            ))}
          </div>
          <div className="shimmer" style={{ height: "200px", borderRadius: "var(--radius-lg)", marginBottom: "24px" }} />
          <div className="shimmer" style={{ height: "300px", borderRadius: "var(--radius-lg)" }} />
        </div>
      </AppLayout>
    );
  }

  const analyticsCards = analytics
    ? [
        {
          label: "Invested",
          value: `₹${Number(analytics.invested).toLocaleString("en-IN")}`,
          icon: MdAccountBalance,
          color: "#3b82f6",
        },
        {
          label: "Current Value",
          value: `₹${Number(analytics.currentValue).toLocaleString("en-IN")}`,
          icon: MdShowChart,
          color: "#f59e0b",
        },
        {
          label: "Profit / Loss",
          value: `₹${Number(analytics.profitLoss).toLocaleString("en-IN")}`,
          icon: analytics.profitLoss >= 0 ? MdTrendingUp : MdTrendingDown,
          color: analytics.profitLoss >= 0 ? "var(--success)" : "var(--danger)",
          glow: true,
          isProfit: analytics.profitLoss >= 0,
        },
        {
          label: "Return %",
          value: `${analytics.returnPercent}%`,
          icon: MdPercent,
          color: analytics.returnPercent >= 0 ? "var(--success)" : "var(--danger)",
        },
      ]
    : [];

  return (
    <AppLayout>
      <AnimatedBackground variant="stream" />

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
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 700,
              letterSpacing: "-0.5px",
              marginBottom: "32px",
            }}
          >
            Portfolio Details
          </h1>
        </ScrollReveal>

        {/* Analytics Cards */}
        {analytics && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "16px",
              marginBottom: "40px",
            }}
          >
            {analyticsCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <ScrollReveal key={card.label} delay={i + 1}>
                  <GlassCard
                    tilt
                    className={
                      card.glow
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
                        marginBottom: "14px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "12px",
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
                          width: "34px",
                          height: "34px",
                          borderRadius: "var(--radius-sm)",
                          background: `${card.color}15`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={18} style={{ color: card.color }} />
                      </div>
                    </div>
                    <p
                      className="animate-in"
                      style={{
                        fontSize: "24px",
                        fontWeight: 700,
                        color: card.glow || card.label === "Return %" ? card.color : "var(--text-primary)",
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "-0.5px",
                      }}
                    >
                      {card.value}
                    </p>
                  </GlassCard>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        {/* Holdings Table */}
        <ScrollReveal delay={1}>
          <h2
            style={{
              fontSize: "20px",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            Holdings
          </h2>

          <div className="table-wrapper" style={{ marginBottom: "40px" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Quantity</th>
                  <th>Avg Cost</th>
                  <th>Invested</th>
                </tr>
              </thead>
              <tbody>
                {holdings.length > 0 ? (
                  holdings.map((holding) => (
                    <tr key={holding.symbol}>
                      <td>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontWeight: 600,
                            color: "var(--accent)",
                          }}
                        >
                          {holding.symbol}
                        </span>
                      </td>
                      <td className="mono">{holding.quantity}</td>
                      <td className="mono">₹{holding.avgCost}</td>
                      <td className="mono">₹{Number(holding.invested).toLocaleString("en-IN")}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      style={{
                        textAlign: "center",
                        padding: "32px",
                        color: "var(--text-muted)",
                      }}
                    >
                      No holdings found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Pie Chart */}
        {analytics?.holdings?.length > 0 && (
          <ScrollReveal delay={2}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              Portfolio Allocation
            </h2>
            <GlassCard style={{ marginBottom: "40px" }}>
              <PortfolioPieChart data={analytics.holdings} />
            </GlassCard>
          </ScrollReveal>
        )}

        {/* Add Transaction Form */}
        <ScrollReveal delay={1}>
          <h2
            style={{
              fontSize: "20px",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            Add Transaction
          </h2>

          <GlassCard style={{ marginBottom: "40px" }}>
            <form
              onSubmit={handleSubmit}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: "12px",
                alignItems: "end",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Symbol
                </label>
                <input
                  name="symbol"
                  placeholder="AAPL"
                  value={formData.symbol}
                  onChange={handleChange}
                  className="input"
                  style={{ fontFamily: "var(--font-mono)" }}
                  required
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="select"
                >
                  <option value="BUY">BUY</option>
                  <option value="SELL">SELL</option>
                </select>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="100"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  placeholder="150.00"
                  value={formData.price}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-accent"
                style={{ height: "46px" }}
              >
                <MdAdd size={18} />
                {submitting ? "Adding..." : "Add"}
              </button>
            </form>
          </GlassCard>
        </ScrollReveal>

        {/* Transactions Section */}
        <ScrollReveal delay={1}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 600,
              }}
            >
              Transactions
            </h2>

            <button
              onClick={() => exportPortfolioCSV(filteredTransactions)}
              className="btn btn-ghost btn-sm"
            >
              <MdFileDownload size={16} />
              Export CSV
            </button>
          </div>

          {/* Filters */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "16px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ position: "relative", flex: "1", minWidth: "200px" }}>
              <MdSearch
                size={18}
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
                placeholder="Search symbol..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input"
                style={{ paddingLeft: "42px" }}
              />
            </div>

            <div style={{ position: "relative", minWidth: "130px" }}>
              <MdFilterList
                size={16}
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="select"
                style={{ paddingLeft: "38px" }}
              >
                <option value="ALL">All Types</option>
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
              </select>
            </div>

            <div style={{ position: "relative", minWidth: "150px" }}>
              <MdSort
                size={16}
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="select"
                style={{ paddingLeft: "38px" }}
              >
                <option value="DESC">Newest First</option>
                <option value="ASC">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Stock</th>
                  <th>Type</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tx) => (
                    <tr key={tx._id}>
                      <td className="mono">
                        {new Date(tx.date).toLocaleDateString()}
                      </td>
                      <td>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontWeight: 600,
                            color: "var(--accent)",
                          }}
                        >
                          {tx.symbol}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "3px 10px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 600,
                            background:
                              tx.type === "BUY"
                                ? "var(--success-glow)"
                                : "var(--danger-glow)",
                            color:
                              tx.type === "BUY"
                                ? "var(--success)"
                                : "var(--danger)",
                          }}
                        >
                          {tx.type}
                        </span>
                      </td>
                      <td className="mono">{tx.quantity}</td>
                      <td className="mono">₹{tx.price}</td>
                      <td>
                        <button
                          onClick={() => handleDelete(tx._id)}
                          className="btn btn-danger btn-sm"
                        >
                          <MdDelete size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: "center",
                        padding: "32px",
                        color: "var(--text-muted)",
                      }}
                    >
                      No transactions match your filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </AppLayout>
  );
}

export default PortfolioDetailsPage;