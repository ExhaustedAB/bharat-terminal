from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from screener import filter_stocks, compare_stocks
from services.data_service import get_price_history


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"project": "Bharat Terminal", "status": "running"}


# ===== SCREENER (UNCHANGED) =====
@app.post("/screener")
def run(filters: dict = {}):
    
    result = filter_stocks(None, filters)

    return {
        "count": len(result),
        "data": result,
        "engine": "bharat_v1"
    }


# ===== NEW: COMPARE ENDPOINT =====
@app.post("/compare")
def compare(data: dict):

    symbol_a = data.get("a")
    symbol_b = data.get("b")

    if not symbol_a or not symbol_b:
        return {"error": "Both stock symbols required"}

    result = compare_stocks(symbol_a, symbol_b)

    return {
        "engine": "bharat_compare_v1",
        "result": result
    }
@app.get("/chart/{symbol}")
def get_chart(symbol: str):
    data = get_price_history(symbol)

    return {
        "symbol": symbol,
        "data": data
    }
portfolio = []

@app.post("/add-portfolio")
def add_portfolio(data: dict):
    portfolio.append(data)
    return {"message": "Added", "portfolio": portfolio}


@app.get("/portfolio")
def get_portfolio():
    return {"portfolio": portfolio}
