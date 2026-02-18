// ===== BHARAT TERMINAL – SUPER APP (STABLE CTO VERSION) =====

import React, { useState } from "react";
import { runScreener, getChart } from "./api";
import StockChart from "./StockChart";

function App() {

  const [activeModule, setActiveModule] = useState("screener");

  const [allData, setAllData] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selected, setSelected] = useState(null);
  const [userType, setUserType] = useState("retail");

  const [minRoe, setMinRoe] = useState("");
  const [maxPe, setMaxPe] = useState("");
  const [minGrowth, setMinGrowth] = useState("");
  const [minScore, setMinScore] = useState("");

  const [stockA, setStockA] = useState("");
  const [stockB, setStockB] = useState("");
  const [compareResult, setCompareResult] = useState(null);

  const [chartData, setChartData] = useState([]);

  const [portfolio, setPortfolio] = useState([]);
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  // ===== API CALL =====
  const handleClick = async () => {
    try {
      setLoading(true);
      setError("");

      const filters = { minRoe, maxPe, minGrowth, minScore };
      const res = await runScreener(filters);

      const list = res.data.data || res.data || [];

      setAllData(list);
      setData(list);

    } catch (err) {
      setError("Backend connect nahi ho raha – FastAPI run karo");
    }

    setLoading(false);
  };

  // ===== FILTER =====
  const applyFilters = () => {
    let filtered = allData;

    if (minRoe) filtered = filtered.filter(s => s.roe >= Number(minRoe));
    if (maxPe) filtered = filtered.filter(s => s.pe <= Number(maxPe));
    if (minGrowth) filtered = filtered.filter(s => s.revenue_growth >= Number(minGrowth));
    if (minScore) filtered = filtered.filter(s => s.score >= Number(minScore));

    setData(filtered);
  };

  // ===== LOGIC =====
  const getColor = (score) => {
    if (score > 70) return "green";
    if (score > 50) return "orange";
    return "red";
  };

  const getRecommendation = (s) => {
    if (s.score >= 70 && s.roe > 18 && s.pe < 25)
      return { text: "Strong Buy", color: "green" };

    if (s.score >= 50 && s.roe > 12)
      return { text: "Hold", color: "orange" };

    return { text: "Avoid", color: "red" };
  };

  const getReason = (s) => {
    let reason = [];

    if (s.roe > 18) reason.push("ROE strong – business profitable hai");
    if (s.pe > 30) reason.push("PE expensive – valuation high hai");
    if (s.revenue_growth < 5) reason.push("Growth slow hai");
    if (s.debt_to_equity > 80) reason.push("Debt zyada hai");

    return reason;
  };

  // ===== AI ENGINE =====
  const getSmartAdvice = (s) => {
    if (userType === "retail") {
      if (s.score > 70) return "Good stock – long term ke liye";
      if (s.score > 50) return "Wait for better entry";
      return "Avoid – risk zyada hai";
    }

    if (userType === "student") {
      return `ROE ${s.roe}% | PE ${s.pe} | Score ${s.score}`;
    }

    if (userType === "advisor") {
      return `ROE ${s.roe}% | PE ${s.pe} | Growth ${s.revenue_growth}% | Risk ${s.risk}`;
    }

    return "";
  };

  // ===== COMPARE =====
  const handleCompare = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a: stockA, b: stockB })
      });

      const data = await res.json();

      // ✅ FIX: backend may return direct object
      setCompareResult(data.result || data);

    } catch (err) {
      alert("Compare API error");
    }
  };

  // ===== PORTFOLIO ADD =====
  const addToPortfolio = () => {
    if (!selected || !quantity || !buyPrice) return;

    const item = {
      symbol: selected.symbol,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice),
      currentPrice: selected.price || 100
    };

    setPortfolio([...portfolio, item]);
    setQuantity("");
    setBuyPrice("");
  };

  return (
    <div style={{ display: "flex", fontFamily: "Arial" }}>

      {/* ===== SIDEBAR ===== */}
      <div style={{
        width: 220,
        backgroundColor: "#020617",
        color: "white",
        padding: 20,
        minHeight: "100vh"
      }}>
        <h3 style={{ color: "#22c55e" }}>IN Bharat</h3>

        <p>Modules</p>

        <div onClick={() => setActiveModule("screener")} style={{ cursor: "pointer", marginBottom: 10 }}>
          📊 Screener
        </div>

        <div onClick={() => setActiveModule("compare")} style={{ cursor: "pointer", marginBottom: 10 }}>
          ⚔️ Compare
        </div>

        <div onClick={() => setActiveModule("charts")} style={{ cursor: "pointer" }}>
          📈 Charts
        </div>

        <h4 style={{ marginTop: 20 }}>User Type</h4>
        <select value={userType} onChange={e => setUserType(e.target.value)}>
          <option value="retail">Retail</option>
          <option value="student">Student</option>
          <option value="advisor">Advisor</option>
        </select>
      </div>

      {/* ===== MAIN ===== */}
      <div style={{
        flex: 1,
        padding: 30,
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white"
      }}>

        <h1 style={{ color: "#22c55e" }}>Bharat Terminal</h1>

        {/* ===== SCREENER ===== */}
        {activeModule === "screener" && (
          <>
            <button onClick={handleClick}>Run Screener</button>

            <div style={{ marginTop: 10 }}>
              <input placeholder="Min ROE" value={minRoe} onChange={e => setMinRoe(e.target.value)} />
              <input placeholder="Max PE" value={maxPe} onChange={e => setMaxPe(e.target.value)} />
              <input placeholder="Min Growth" value={minGrowth} onChange={e => setMinGrowth(e.target.value)} />
              <input placeholder="Min Score" value={minScore} onChange={e => setMinScore(e.target.value)} />
              <button onClick={applyFilters}>Apply</button>
            </div>

            <table style={{ marginTop: 20, width: "100%", backgroundColor: "#1e293b" }}>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>ROE</th>
                  <th>PE</th>
                  <th>Score</th>
                  <th>Risk</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data && data.length > 0 ? data.map((s, i) => (
                  <tr key={i}
                    onClick={async () => {
                      setSelected(s);
                      try {
                        const res = await getChart(s.symbol);
                        setChartData(res.data.data || []);
                      } catch {
                        setChartData([]);
                      }
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{s.symbol}</td>
                    <td>{s.roe}%</td>
                    <td>{s.pe}</td>
                    <td style={{ color: getColor(s.score) }}>{s.score}</td>
                    <td>{s.risk}</td>
                    <td style={{ color: getRecommendation(s).color }}>
                      {getRecommendation(s).text}
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="6">No Data</td></tr>
                )}
              </tbody>
            </table>

            {selected && (
              <div style={{ marginTop: 20, backgroundColor: "#1e293b", padding: 15 }}>
                <h3>{selected.symbol} – Analysis</h3>

                <p>ROE: {selected.roe}%</p>
                <p>PE: {selected.pe}</p>

                <h4 style={{ color: getRecommendation(selected).color }}>
                  {getRecommendation(selected).text}
                </h4>

                <ul>
                  {getReason(selected).map((r, i) => <li key={i}>{r}</li>)}
                </ul>

                <h4>AI Insight 🧠</h4>
                <p style={{ color: "#38bdf8" }}>{getSmartAdvice(selected)}</p>

                <h4>Price Trend 📈</h4>
                <StockChart data={chartData} />

                <h4>Add to Portfolio</h4>
                <input placeholder="Qty" value={quantity} onChange={e => setQuantity(e.target.value)} />
                <input placeholder="Buy Price" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} />
                <button onClick={addToPortfolio}>Add</button>
              </div>
            )}

            {portfolio.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <h3>Portfolio</h3>
                {portfolio.map((p, i) => (
                  <div key={i}>
                    {p.symbol} | Qty: {p.quantity} | Buy: {p.buyPrice}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ===== COMPARE ===== */}
        {activeModule === "compare" && (
          <>
            <h2>Compare Stocks ⚔️</h2>

            <input value={stockA} onChange={e => setStockA(e.target.value)} />
            <input value={stockB} onChange={e => setStockB(e.target.value)} />

            <button onClick={handleCompare}>Compare</button>

            {compareResult && (
              <div style={{ marginTop: 20 }}>
                <h3>Winner: {compareResult.winner}</h3>
                <ul>
                  {compareResult.reasons.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            )}
          </>
        )}

        {/* ===== CHART MODULE ===== */}
        {activeModule === "charts" && selected && (
          <>
            <h2>{selected.symbol} Chart</h2>
            <StockChart data={chartData} />
          </>
        )}

      </div>
    </div>
  );
}

export default App;
