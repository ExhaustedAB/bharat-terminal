import yfinance as yf


def get_stock(symbol):
    try:
        t = yf.Ticker(symbol + ".NS")
        info = t.info

        return {
            "symbol": symbol,

            "roe": round(info.get("returnOnEquity", 0) * 100, 2),

            "pe": round(info.get("trailingPE", 0), 2),

            "revenue_growth": round(info.get("revenueGrowth", 0) * 100, 2),

            "profit_margin": round(info.get("profitMargins", 0) * 100, 2),

            "debt_to_equity": round(info.get("debtToEquity", 0), 2),

            "market_cap": info.get("marketCap", 0),

            "price": info.get("currentPrice", 0)
        }

    except Exception as e:
        print("Error in", symbol, e)
        return None
def get_price_history(symbol):
    try:
        t = yf.Ticker(symbol + ".NS")

        hist = t.history(period="1mo")

        data = []

        for date, row in hist.iterrows():
            data.append({
                "date": str(date.date()),
                "price": round(row["Close"], 2)
            })

        return data

    except Exception as e:
        print("Chart error:", symbol, e)
        return []
