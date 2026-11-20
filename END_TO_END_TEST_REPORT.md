# CertiChain End-to-End Test Report

| Field | Details |
|---|---|
| **Tester** | Ujala Ali Qureshi |
| **Course** | SEN0401 Special Topics: Blockchain · Istanbul Kültür University |
| **Date** | 20 November 2026 (Local Suite) · Live Sepolia Run Pending |
| **Environment** | macOS (Apple Silicon) · Node.js `v26.13.1` · npm `11.20.0` · Google Chrome |
| **Sepolia Contract** | `0x7B40B303bD39685Ed6f7A236ff7E8F21D5D6B860` (`CertificateRegistry.sol`) |

---

## Summary of Test Results

| # | Test Case | Component | Status | Evidence |
|---|---|---|---|---|
| **T1** | Smart contract automated test suite (`npm test`) | `/contracts` (Hardhat) | ✅ Pass (`16/16`) | `test-screenshots/ScreenShot1.png` |
| **T2** | Certificate service automated test suite (`npm test`) | `/service` (Node test runner) | ✅ Pass (`43/43`) | `test-screenshots/ScreenShot2.png` |
| **T3** | Empty CSV upload rejection | `web/issue.html` | ✅ Pass | `test-screenshots/ScreenShot3.png` |
| **T4** | 5-name CSV with Turkish characters (`ç, ğ, ı, İ, ö, ş, ü`) | `web/issue.html` + `/service` | ✅ Pass | `test-screenshots/ScreenShot4.png`, `test-screenshots/ScreenShot5.png` |
| **T5** | Edited / tampered PDF verification check | `web/verify.html` (Sepolia RPC) | ✅ Pass (`Not found`) | `test-screenshots/ScreenShot6.png` |
| **T6** | Live Sepolia batch issuance (`issueBatch` via MetaMask) + QR scan → `Valid` | `web/issue.html` + Sepolia + `web/verify.html` | ⏳ Pending (`ISSUER_ROLE` / Nov 23 run) | *To be added after live Sepolia run* |
| **T7** | Live Sepolia revocation (`revoke`) → `Revoked` | Sepolia + `web/verify.html` | ⏳ Pending (`ISSUER_ROLE` / Nov 23 run) | *To be added after live Sepolia run* |

---

## T1 — Smart Contract Unit Tests (`/contracts`)

- **Command:** `cd contracts && npm install && npm test`
- **Result:** **16 passing (884ms)**, 0 failing. Compiled 6 Solidity files cleanly.
- **Key checks verified:** Single issue, batch issue (including 70-certificate batch using `1,935,835` gas), rejection of empty batches/hashes, duplicate rejection, `ISSUER_ROLE` access control enforcement, revocation flow, and zero personal data emitted in on-chain events.

![Contracts Hardhat Test Suite](test-screenshots/ScreenShot1.png)

---

## T2 — Certificate Service Unit & Integration Tests (`/service`)

- **Command:** `cd service && npm install && npm test`
- **Result:** **43 passing, 0 failing** (`974.56 ms`).
- **Key checks verified:** W3C VC v2.0 JSON-LD builder, deterministic canonical SHA-256 hashing (`HASHING.md` spec), UTF-8 Turkish/Arabic character preservation, SHACL validation gate, QR code generation, PDF generation with embedded `certichain-certificate.json`, tamper detection, KVKK privacy checks, and REST API endpoints (`/api/health`, `/api/issue`).

![Service Automated Test Suite](test-screenshots/ScreenShot2.png)

---

## T3 — Empty CSV Handling (`web/issue.html`)

- **Steps:** Opened `web/issue.html` in Google Chrome and uploaded an empty file (`empty.csv`).
- **Expected:** Dashboard rejects the file with a clear error message and keeps the **Issue certificates** button disabled.
- **Actual:** Displayed **`The file is empty. Nothing to issue.`** and kept **Issue certificates** disabled.

![Empty CSV Validation Error](test-screenshots/ScreenShot3.png)

---

## T4 — 5-Name Turkish Character CSV & PDF Rendering

- **Test Data (`turkish-5.csv`):** 5 attendees covering all Turkish special characters (`ç, ğ, ı, İ, ö, ş, ü`):
  1. `Ayşe Yılmaz` (`ayse.yilmaz@stu.iku.edu.tr`)
  2. `Çağrı Öztürk` (`cagri.ozturk@stu.iku.edu.tr`)
  3. `İbrahim Şahin` (`ibrahim.sahin@stu.iku.edu.tr`)
  4. `Gökçe Aydın` (`gokce.aydin@stu.iku.edu.tr`)
  5. `Ümit Kılıç` (`umit.kilic@stu.iku.edu.tr`)
- **Event Details:** `Git & GitHub Workshop` · `2026-12-05` · `IKU Computer Club`
- **Actual Result (Dashboard):** All 5 rows parsed without encoding corruption, displayed green `✔` checks, and reported **`5 attendees ready.`**
- **Actual Result (Generated PDF):** Rendered `cert-1.pdf` (`Ayşe Yılmaz`) cleanly with crisp Turkish characters, workshop title, issue date, certificate hash, and scannable verification QR code.

![Turkish 5-Name CSV Preview](test-screenshots/ScreenShot4.png)

![Rendered Turkish Certificate PDF](test-screenshots/ScreenShot5.png)

---

## T5 — Tampered / Edited PDF Detection (`web/verify.html`)

- **Steps:** Modified the embedded `certichain-certificate.json` recipient name inside `cert-1.pdf`, saved as `cert-1-EDITED.pdf`, and uploaded it to `web/verify.html` (connected to the live Sepolia `CertificateRegistry` contract).
- **Expected:** Browser computes a different SHA-256 hash (`0x4aaad5ce98ca6c096576468d55d80670ee304e8485c49d2c54574db60c415e72`) and returns **`❌ Not found`**.
- **Actual:** `web/verify.html` immediately flagged **`❌ Not found`** with the explanation: *"This file does not match any issued certificate. It may have been edited after it was issued."*

![Edited PDF Verification Result](test-screenshots/ScreenShot6.png)

---

## T6 — Live Sepolia Issuance (`issueBatch`) & QR Verification (`⏳ Pending`)

- **Status:** Waiting for `ISSUER_ROLE` MetaMask permission or the scheduled 23 November team test run.
- **Planned Steps:** Connect authorised MetaMask wallet on Sepolia → issue `turkish-5.csv` batch → record Sepolia Etherscan transaction link → scan QR code on smartphone and upload PDF on `web/verify.html` → capture **`✅ Valid`** screenshot.

---

## T7 — Live Sepolia Certificate Revocation (`⏳ Pending`)

- **Status:** Waiting for `ISSUER_ROLE` MetaMask permission or the scheduled 23 November team test run.
- **Planned Steps:** Call `revoke(bytes32)` on one certificate from the T6 batch → verify on `web/verify.html` → capture **`⚠️ Revoked`** screenshot showing both issue and revocation timestamps.
