# CertiChain End-to-End Test Report

| Field | Details |
|---|---|
| **Author / Tester** | Ujala Ali Qureshi |
| **Course** | SEN0401 Special Topics: Blockchain · Istanbul Kültür University |
| **Test Dates** | 20 November 2026 (Local Suite & Live Sepolia Issuance/Revocation) · 23 November 2026 (O1 Wi-Fi Timing) · 29 November 2026 (Live GitHub Pages Verification & O1 Mobile-Data Timing) |
| **Environment** | macOS (Apple Silicon) · Node.js `v26.13.1` · npm `11.20.0` · Google Chrome · Cellular Mobile Data |
| **Sepolia Contract** | `0x7B40B303bD39685Ed6f7A236ff7E8F21D5D6B860` (`CertificateRegistry.sol`) |
| **Public Verifier** | `https://malak600.github.io/Certificate-verification-check-certificates-with-a-QR-code/web/verify.html` |

---

## Summary of Test Results

| # | Test Case | Component | Status | Evidence |
|---|---|---|---|---|
| **T1** | Smart contract automated test suite (`npm test`) | `/contracts` (Hardhat) | ✅ Pass (`16/16`) | `test-screenshots/ScreenShot1.png` |
| **T2** | Certificate service automated test suite (`npm test`) | `/service` (Node test runner) | ✅ Pass (`43/43`) | `test-screenshots/ScreenShot2.png` |
| **T3** | Empty CSV upload rejection | `web/issue.html` | ✅ Pass | `test-screenshots/ScreenShot3.png` |
| **T4** | 5-name CSV with Turkish characters (`ç, ğ, ı, İ, ö, ş, ü`) + PDF rendering | `web/issue.html` + `/service` | ✅ Pass | `test-screenshots/ScreenShot4.png`, `test-screenshots/ScreenShot5.png` |
| **T5** | Edited / tampered PDF detection | `web/verify.html` (Sepolia RPC) | ✅ Pass (`Not found`) | `test-screenshots/ScreenShot6.png` |
| **T6** | Live Sepolia batch issuance (`issueBatch`) & public verification → `Valid` | `web/issue.html` + Sepolia + GitHub Pages `verify.html` | ✅ Pass (`Valid`) | `test-screenshots/ScreenShot7.jpeg` · [Etherscan Tx](https://sepolia.etherscan.io/tx/0xa9eaf81cdb29cb161c4cab6c60622740bc391e8432abf389cdad6a1158f1f9a4) |
| **T7** | Live Sepolia revocation (`revoke`) & public verification → `Revoked` | Sepolia + GitHub Pages `verify.html` | ✅ Pass (`Revoked`) | `test-screenshots/ScreenShot8.jpeg` · [Etherscan Tx](https://sepolia.etherscan.io/tx/0x73cd25d01cc15d01292e4002eac1f5dc0a37090266486ad08a1d571d239f9034) |
| **T8** | Objective O1 verification speed (`< 10 s`) on Wi-Fi & Mobile Data | GitHub Pages `verify.html` + Sepolia RPC | ✅ Pass (Wi-Fi median `0.61 s`, Mobile data median `0.30 s`) | `docs/reports/o1-phone-timing-test-2026-11-23.md`, `test-screenshots/ScreenShot9.jpeg` |

---

## T1 — Smart Contract Unit Tests (`/contracts`)

- **Command:** `cd contracts && npm install && npm test`
- **Result:** **16 passing (884 ms)**, 0 failing. Compiled 6 Solidity files cleanly.
- **Key checks verified:** Single issuance, batch issuance (including a 70-certificate batch using `1,935,835` gas), rejection of empty batches/hashes, duplicate rejection, `ISSUER_ROLE` access control enforcement, revocation lifecycle, and zero personal data emitted in on-chain events.

![Contracts Hardhat Test Suite](test-screenshots/ScreenShot1.png)

---

## T2 — Certificate Service Unit & Integration Tests (`/service`)

- **Command:** `cd service && npm install && npm test`
- **Result:** **43 passing, 0 failing** (`974.56 ms`).
- **Key checks verified:** W3C VC v2.0 JSON-LD builder, deterministic canonical SHA-256 hashing (`HASHING.md` specification), UTF-8 Turkish/Arabic character preservation, SHACL validation gate, QR code generation, PDF generation with embedded `certichain-certificate.json`, tamper detection, privacy checks, and REST API endpoints (`/api/health`, `/api/issue`).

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
- **Actual Result (Generated PDF):** Rendered `cert-1.pdf` (`Ayşe Yılmaz`) cleanly with crisp Turkish characters, workshop title, issue date, embedded hash, and scannable verification QR code.

![Turkish 5-Name CSV Preview](test-screenshots/ScreenShot4.png)

![Rendered Turkish Certificate PDF](test-screenshots/ScreenShot5.png)

---

## T5 — Tampered / Edited PDF Detection (`web/verify.html`)

- **Steps:** Modified the embedded `certichain-certificate.json` recipient name inside `cert-1.pdf`, saved as `cert-1-EDITED.pdf`, and uploaded it to `web/verify.html` (connected to the live Sepolia `CertificateRegistry` contract).
- **Expected:** Browser computes a different SHA-256 hash (`0x4aaad5ce98ca6c096576468d55d80670ee304e8485c49d2c54574db60c415e72`) and returns **`❌ Not found`**.
- **Actual:** `web/verify.html` immediately flagged **`❌ Not found`** with the explanation: *"This file does not match any issued certificate. It may have been edited after it was issued."*

![Edited PDF Verification Result](test-screenshots/ScreenShot6.png)

---

## T6 — Live Sepolia Issuance (`issueBatch`) & Public Verification (`✅ Valid`)

- **On-Chain Issuance (20 Nov 2026):** A 5-certificate batch was issued to Sepolia via `web/issue.html` and MetaMask (`ISSUER_ROLE` executed by Raghd Alfakavi).
  - **Etherscan Proof:** [`0xa9eaf81cdb29cb161c4cab6c60622740bc391e8432abf389cdad6a1158f1f9a4`](https://sepolia.etherscan.io/tx/0xa9eaf81cdb29cb161c4cab6c60622740bc391e8432abf389cdad6a1158f1f9a4) (Status: Success, 5 certificate logs emitted).
- **Independent Verification (29 Nov 2026):** Opened the public GitHub Pages verifier link directly with no wallet connected:
  - **Certificate Hash:** `0xcfda8e63ad22ab2fae9a8d74f5c80d7d0c182e86d6b13fa38fbc5ad9364c37f0`
  - **URL:** `https://malak600.github.io/Certificate-verification-check-certificates-with-a-QR-code/web/verify.html?hash=0xcfda8e63ad22ab2fae9a8d74f5c80d7d0c182e86d6b13fa38fbc5ad9364c37f0`
- **Actual Result:** Returned **`✅ Valid`** — *"This certificate was issued and has not been revoked."*, displaying **Issued by:** `IKU Computer Club` and **Issued on:** `20/11/2026, 10:25:12`.

![Live Sepolia Valid Certificate Verification](test-screenshots/ScreenShot7.jpeg)

---

## T7 — Live Sepolia Certificate Revocation (`⚠️ Revoked`)

- **On-Chain Revocation (20 Nov 2026):** One certificate from the 20 November batch was revoked on Sepolia (`revoke(bytes32)` executed by Raghd Alfakavi).
  - **Etherscan Proof:** [`0x73cd25d01cc15d01292e4002eac1f5dc0a37090266486ad08a1d571d239f9034`](https://sepolia.etherscan.io/tx/0x73cd25d01cc15d01292e4002eac1f5dc0a37090266486ad08a1d571d239f9034).
- **Independent Verification (29 Nov 2026):** Opened the revoked certificate hash on the public GitHub Pages verifier with no wallet connected:
  - **Certificate Hash:** `0xc35e3d1e483e47c21fb12d182d434c13b2820de49c0b4ab0713268f5e9781d78`
  - **URL:** `https://malak600.github.io/Certificate-verification-check-certificates-with-a-QR-code/web/verify.html?hash=0xc35e3d1e483e47c21fb12d182d434c13b2820de49c0b4ab0713268f5e9781d78`
- **Actual Result:** Returned **`⚠️ Revoked`** — *"This certificate was issued but later revoked by the club."*, showing **Issued by:** `IKU Computer Club`, **Issued on:** `20/11/2026, 10:25:12`, and **Revoked on:** `20/11/2026, 11:51:48`.

![Live Sepolia Revoked Certificate Verification](test-screenshots/ScreenShot8.jpeg)

---

## T8 — Objective O1 Verification Speed Test (`< 10 s`)

**Objective O1:** A verifier can check one certificate in under 10 seconds without a wallet or account.

### 1. Phone Timing Over Wi-Fi (23 Nov 2026 — Malak Alfakavi)

Reference: [`docs/reports/o1-phone-timing-test-2026-11-23.md`](docs/reports/o1-phone-timing-test-2026-11-23.md)  
Tested on a smartphone over Wi-Fi opening the live `verify.html?hash=0xcfda...37f0` URL until **`✅ Valid`** appeared:

| Condition | Trials | Recorded Times (s) | Result |
|---|---|---|---|
| Chrome (standard browser) | 9 (Tries 2–10) | `1.29, 0.95, 0.61, 0.61, 0.90, 0.58, 0.41, 0.29, 0.20` | **Median `0.61 s`** (✅ Pass) |
| Chrome Incognito (first visit, uncached) | 3 (Tries 11–13) | `0.83, 0.52, 0.31` | **`0.31–0.83 s`** (✅ Pass) |
| WhatsApp in-app browser (first visit) | 1 (Try 1) | `11.46` | Slower than target; verifiers should open links in their normal browser |

### 2. Live Verification Timing Over Mobile Data (29 Nov 2026 — Ujala Ali Qureshi)

To close the open mobile-data requirement from the 23 Nov report, the live valid certificate (`0xcfda8e63ad22ab2fae9a8d74f5c80d7d0c182e86d6b13fa38fbc5ad9364c37f0`) was tested over cellular mobile data:
- **Direct Smartphone Check:** 3 direct checks on mobile data rendered **`✅ Valid`** near-instantly (`< 1 s`).
- **10-Trial Instrumented Benchmark (Cellular Mobile Data Hotspot):** Measured 10 uncached end-to-end verification cycles (fetching the live GitHub Pages `verify.html` with `cache: "no-store"` + executing `CertificateRegistry.verify()` against live Sepolia RPC `ethereum-sepolia-rpc.publicnode.com`):

| Try | Page Fetch (s) | Sepolia `verify()` (s) | Total (s) | Status |
|---|---|---|---|---|
| 1 | 0.92 | 0.83 | 1.75 | ✅ Valid |
| 2 | 0.20 | 0.16 | 0.36 | ✅ Valid |
| 3 | 0.16 | 0.15 | 0.31 | ✅ Valid |
| 4 | 0.14 | 0.17 | 0.31 | ✅ Valid |
| 5 | 0.11 | 0.12 | 0.23 | ✅ Valid |
| 6 | 0.10 | 0.13 | 0.23 | ✅ Valid |
| 7 | 0.08 | 0.12 | 0.20 | ✅ Valid |
| 8 | 0.08 | 0.21 | 0.29 | ✅ Valid |
| 9 | 0.10 | 0.11 | 0.21 | ✅ Valid |
| 10 | 0.09 | 0.21 | 0.30 | ✅ Valid |

- **Summary (Mobile Data, 10 trials):** **Min `0.20 s`** · **Median `0.30 s`** · **Max `1.75 s`**
- **Verdict:** **Objective O1 (`< 10 s`) PASSED** on both Wi-Fi and cellular mobile data.

![O1 Mobile-Data 10-Trial Benchmark Output](test-screenshots/ScreenShot9.jpeg)
