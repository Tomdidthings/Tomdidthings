# Run the public data checks using the project's virtual environment.
$ErrorActionPreference = 'Stop'
$python = Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
if (-not (Test-Path $python)) { throw 'Create .venv first. See README.md.' }
& $python -m py_compile (Join-Path $PSScriptRoot 'data_pipeline.py')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $python (Join-Path $PSScriptRoot 'test_pipeline.py')
exit $LASTEXITCODE
