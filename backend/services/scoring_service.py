def calculate_score(d):

    score = 0

    # profitability
    score += d["roe"] * 0.4
    score += d["profit_margin"] * 0.2

    # growth
    score += d["revenue_growth"] * 0.2

    # valuation
    score += (30 - d["pe"]) * 0.2

    # debt penalty
    if d["debt_to_equity"] > 100:
        score -= 10
    elif d["debt_to_equity"] > 50:
        score -= 5

    return round(score, 2)
