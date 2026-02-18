def get_risk(d):

    risk = 0

    if d["pe"] > 30:
        risk += 2

    if d["roe"] < 10:
        risk += 2

    if d["revenue_growth"] < 5:
        risk += 1

    if d["debt_to_equity"] > 80:
        risk += 2

    if risk <= 1:
        return "Low Risk"

    if risk == 2:
        return "Medium Risk"

    return "High Risk"
