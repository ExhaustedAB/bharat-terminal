# ✅ NEW IMPORT
from services.scoring_service import calculate_score
from services.risk_service import get_risk
from services.data_service import get_stock



# ===== COMPARE ENGINE (UNCHANGED) =====


def compare_stocks(symbol_a, symbol_b):

    a = get_stock(symbol_a)
    b = get_stock(symbol_b)

    if not a or not b:
        return {"error": "Stock data not available"}

    a["score"] = calculate_score(a)
    b["score"] = calculate_score(b)

    a["risk"] = get_risk(a)
    b["risk"] = get_risk(b)

    winner = a if a["score"] > b["score"] else b

    reasons = []

    if a["roe"] > b["roe"]:
        reasons.append(f"{a['symbol']} has better ROE")
    elif b["roe"] > a["roe"]:
        reasons.append(f"{b['symbol']} has better ROE")

    if a["pe"] < b["pe"]:
        reasons.append(f"{a['symbol']} is cheaper valuation")
    elif b["pe"] < a["pe"]:
        reasons.append(f"{b['symbol']} is cheaper valuation")

    if a["revenue_growth"] > b["revenue_growth"]:
        reasons.append(f"{a['symbol']} growing faster")
    elif b["revenue_growth"] > a["revenue_growth"]:
        reasons.append(f"{b['symbol']} growing faster")

    return {
        "stock_a": a,
        "stock_b": b,
        "winner": winner["symbol"],
        "reasons": reasons
    }


# ===== MAIN FUNCTION =====

def filter_stocks(dummy, filters):

    stocks = ["RELIANCE", "TCS", "INFY", "ITC"]

    result = []

    for s in stocks:
        d = get_stock(s)

        if d:
            d["score"] = calculate_score(d)
            d["risk"] = get_risk(d)
            result.append(d)

    if filters:

        minRoe = filters.get("minRoe", "")
        if minRoe != "":
            result = [x for x in result if x["roe"] >= float(minRoe)]

        maxPe = filters.get("maxPe", "")
        if maxPe != "":
            result = [x for x in result if x["pe"] <= float(maxPe)]

        minGrowth = filters.get("minGrowth", "")
        if minGrowth != "":
            result = [x for x in result if x["revenue_growth"] >= float(minGrowth)]

        minScore = filters.get("minScore", "")
        if minScore != "":
            result = [x for x in result if x["score"] >= float(minScore)]

    return sorted(result, key=lambda x: x["score"], reverse=True)
