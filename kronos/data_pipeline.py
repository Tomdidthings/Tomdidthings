import time
import requests
import pandas as pd

SYMBOL_BINANCE = "BTCUSDT"
INTERVAL = "5m"
LOOKBACK_CANDLES = 100


def get_candles(limit=LOOKBACK_CANDLES + 50):
    """
    Requests `limit` candles and excludes the newest row from Binance REST API.
    Returns DataFrame with columns: ['timestamp', 'open', 'high', 'low', 'close', 'volume']
    """
    url = "https://api.binance.us/api/v3/klines"
    params = {"symbol": SYMBOL_BINANCE, "interval": INTERVAL, "limit": limit}

    # Retry with exponential backoff on failure
    for attempt in range(5):
        try:
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()

            df = pd.DataFrame(data, columns=[
                'timestamp', 'open', 'high', 'low', 'close', 'volume',
                'close_time', 'quote_volume', 'trades', 'taker_buy_base',
                'taker_buy_quote', 'ignore'
            ])

            df = df[['timestamp', 'open', 'high', 'low', 'close', 'volume']].copy()
            df[['open', 'high', 'low', 'close', 'volume']] = df[['open', 'high', 'low', 'close', 'volume']].astype(float)
            df['timestamp'] = pd.to_datetime(df['timestamp'], unit='ms')

            # Drop the last row as it's the current incomplete (open) candle
            df = df.iloc[:-1].reset_index(drop=True)
            return df
        except requests.exceptions.RequestException as e:
            if attempt == 4:
                break
            print(f"Candle fetch failed: {e}. Retrying in {2**attempt}s...")
            time.sleep(2**attempt)

    print("Failed to fetch candles after 5 attempts.")
    return pd.DataFrame()
