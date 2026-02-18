def bharat_score(s):

    growth = min(s["revenue_growth"] / 20 * 100, 100)

    profitability = (s["roe"] + s["roce"]) / 2

    risk = max(100 - s["debt_equity"] * 40, 0)

    valuation = max(100 - s["pe"], 0)

    score = (
        0.25 * growth +
        0.25 * profitability +
        0.20 * risk +
        0.20 * valuation +
        0.10 * s["sentiment"]
    )

    return round(score, 2)

