import React from "react";

function StockChart({ data }) {
  if (!data || data.length === 0) {
    return <p>No chart data</p>;
  }

  const max = Math.max(...data.map(d => d.price));

  return (
    <div style={{ marginTop: 10 }}>
      <h4>Price Trend 📈</h4>

      {data.map((d, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          <span style={{ width: 80 }}>{d.date}</span>

          <div
            style={{
              height: 10,
              width: (d.price / max) * 200,
              backgroundColor: "#22c55e",
              margin: "5px"
            }}
          />

          <span>{d.price}</span>
        </div>
      ))}
    </div>
  );
}

export default StockChart;
