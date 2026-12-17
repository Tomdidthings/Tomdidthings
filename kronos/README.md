# Kronos • market data pipeline

This is the read-only input stage of a larger Python automation project. The original workflow used PowerShell to run Python stages in order and stop on failure. The public [PowerShell check](check.ps1) applies the same pattern to compilation and offline tests. It does not submit orders or require account credentials.

[The client](data_pipeline.py) requests five-minute candles, converts numeric fields into a pandas table and skips the newest row because it may still be changing. Each request has a ten-second timeout. Repeated request failures trigger delays of 1, 2, 4 and 8 seconds, then an empty result on the fifth failure. A caller must handle that empty result.

## Run offline tests

From this folder on Windows with Python 3.11 or newer, run the following in PowerShell.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\check.ps1
```

On other systems install the requirements in a Python environment and run `python test_pipeline.py`. The tests replace HTTP calls and delays with mocks. One verifies the newest row is discarded. The other simulates five timeouts. Retry messages during the second case are expected.
