import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

// Curated color palette that works with the ocean/green theme
const CHART_COLORS = [
  "#66b3a1", // brand green
  "#3b82f6", // ocean blue
  "#8b5cf6", // violet
  "#f59e0b", // amber
  "#ef4444", // coral
  "#06b6d4", // teal
  "#ec4899", // pink
  "#84cc16", // lime
  "#f97316", // orange
  "#6366f1", // indigo
];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(12px)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--radius-md)",
          padding: "12px 16px",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontWeight: 600,
            color: "var(--text-primary)",
            marginBottom: "4px",
            fontSize: "14px",
          }}
        >
          {data.name}
        </p>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--text-secondary)",
            fontSize: "13px",
          }}
        >
          ₹{Number(data.value).toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
}

function PortfolioPieChart({ data }) {
  return (
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="marketValue"
            nameKey="symbol"
            cx="50%"
            cy="50%"
            outerRadius={120}
            innerRadius={60}
            paddingAngle={3}
            stroke="none"
            animationBegin={0}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={CHART_COLORS[index % CHART_COLORS.length]}
                style={{
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))",
                  cursor: "pointer",
                  transition: "opacity 0.2s",
                }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PortfolioPieChart;