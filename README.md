# WireMock PoC (Windows 11 + Docker Desktop)

This is a minimal, repeatable demo to verify your Docker Desktop setup and to showcase simple **service virtualization** with **WireMock**.

## What it does
- Starts WireMock on **http://localhost:8081**
- Provides two virtual endpoints:
  - `GET /inventory?sku=...`  → returns fake inventory JSON (fast)
  - `GET /pricing?sku=...`    → returns fake pricing JSON
- You can switch pricing latency by using `pricing-normal.json` (200ms) or `pricing-slow.json` (900ms).

## How to run
1. Install Docker Desktop for Windows (with WSL 2 backend).
2. In a terminal, `cd` into this folder and run:
   ```powershell
   docker compose up -d
   ```
3. Test the endpoints (use a browser or PowerShell):
   - http://localhost:8081/inventory?sku=ABC123
   - http://localhost:8081/pricing?sku=ABC123

   Or via PowerShell:
   ```powershell
   Invoke-RestMethod "http://localhost:8081/inventory?sku=ABC123"
   Invoke-RestMethod "http://localhost:8081/pricing?sku=ABC123"
   ```

4. To switch pricing latency, stop the stack, rename files as needed:
   - Use **pricing-normal.json** for ~200ms responses
   - Use **pricing-slow.json** for ~900ms responses
   (Both files can coexist; WireMock will match either, but you can temporarily move/rename one if you need a single behavior.)

5. Stop the stack:
   ```powershell
   docker compose down
   ```

## Optional: Generate load with k6 (against WireMock directly)
Install k6 (chocolatey, winget, or MSI), then run:
```powershell
$env:BASE_URL="http://localhost:8081"
k6 run k6-wiremock-demo.js
```

## Files
- `docker-compose.yml` → runs WireMock
- `mappings/` → WireMock stubs
  - `inventory-happy.json`
  - `pricing-normal.json`
  - `pricing-slow.json`
  - `inventory-500.json` (returns HTTP 500; move/rename to enable/disable during tests)
- `__files/` → (reserved for larger payloads if you want to serve files)
- `k6-wiremock-demo.js` → quick load test for the virtual endpoints
