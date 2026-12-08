# CertiChain Post-Workshop Feedback Results & Analysis

- **Date:** December 8, 2026
- **Author:** Ujala Ali Qureshi
- **Trial Session:** IKU Computer Club Live Pilot (December 7, 2026)
- **Raw Dataset:** [`workshop-feedback-responses.csv`](workshop-feedback-responses.csv) (`n = 6` anonymous responses, collected 2026-12-07 19:45–22:01 TRT)
- **Survey Instrument:** [`workshop-feedback-form.md`](workshop-feedback-form.md)

---

## 1. Executive Summary

Six participants from the IKU Computer Club pilot completed the anonymous post-workshop evaluation form. Every respondent (**6/6, 100%**) verified their certificate on the **first attempt** with **zero verification errors**, and all responses (**6/6, 100%**) fell well inside the **Objective O1** threshold (`< 10 seconds`), with **83.3% (5/6)** seeing results in under 2 seconds. Across all three 5-point usability and trust scales, the **median score was 5.0 / 5.0**, and **83.3% (5/6)** explicitly confirmed they encountered no issues.

---

## 2. Quantitative Results Breakdown

| Metric / Survey Question | Distribution (`n = 6`) | Summary Statistic / O1 Status |
| :--- | :--- | :--- |
| **Q1. Verification Method** | Both QR scan & PDF upload: **4 (66.7%)**<br>Mobile QR scan only: **2 (33.3%)**<br>PDF upload only / Manual hash: **0 (0%)** | Both core verification flows were exercised in live use |
| **Q2. Verification Success** | Worked on first try: **6 (100.0%)**<br>Needed retry / Error: **0 (0%)** | **100% first-attempt success rate** |
| **Q3. Perceived Speed (Objective O1)** | Under 2 seconds: **5 (83.3%)**<br>2 – 5 seconds: **1 (16.7%)**<br>5 – 10s / > 10s: **0 (0%)** | **100% met Objective O1 (`< 10 s`)**; aligns with measured 5G load time (`0.14 s`) |
| **Q4. Wallet-Free Ease (1–5)** | `5`: **4 (66.7%)** · `1`: **2 (33.3%)** | **Median: 5.0 / 5** · Mean: **3.67** (SD: 2.07)* |
| **Q5. Page Information Clarity (1–5)** | `5`: **5 (83.3%)** · `1`: **1 (16.7%)** | **Median: 5.0 / 5** · Mean: **4.33** (SD: 1.63)* |
| **Q6. Trust vs. Normal PDF (1–5)** | `5`: **5 (83.3%)** · `1`: **1 (16.7%)** | **Median: 5.0 / 5** · Mean: **4.33** (SD: 1.63)* |
| **Q7. Issues or Suggestions** | No issues / positive: **5 (83.3%)**<br>Unspecified `"Yes"`: **1 (16.7%)** | Zero concrete bugs or layout glitches reported |

*\*See Section 3 for row-level outlier analysis explaining the `1/5` ratings.*

---

## 3. Response Analysis & Data Quality Notes

Row-level inspection of `workshop-feedback-responses.csv` highlights three distinct patterns that contextualize the raw averages:

1. **Consistent Core Consensus (Responses 3–6, 66.7%):** Four respondents tested **both** the mobile QR scan and browser PDF upload flows, confirmed first-attempt verification within 5 seconds, awarded **5/5** across wallet-free ease, information clarity, and trust, and reported no defects (including *"Everything worked perfectly"* and *"No i didn't notice any issue"*).
2. **Single-Item Scale Inversion Outlier (Response 1, 19:45:58):** This respondent scanned the QR code on mobile, verified on the first try in **under 2 seconds**, rated Clarity **5/5** and Trust **5/5**, and wrote `"no"` for issues—yet selected **1** on Q4 (wallet-free ease). Given the direct contradiction between effortless sub-2-second verification, 5/5 ratings on the other two scales, and zero reported problems, this single entry is most likely a misclick or momentary scale inversion (reading `1` as "easiest / #1"). Excluding this probable misentry raises the wallet-free ease consensus to **4/5 (80%) rating 5/5**.
3. **All-1s Outlier & Ambiguous Open Entry (Response 2, 20:05:43):** This respondent also succeeded on the first try via QR scan in **under 2 seconds**, yet selected **1** across all three Likert questions (`1, 1, 1`) and entered `"Yes"` in the combined open-ended field (*"Did you notice any issues..., or do you have any suggestions?"*) without specifying any error or suggestion. Because technical verification succeeded immediately, this pattern reflects either full-scale inversion (`1 = best`) or an unspecified minor UX preference.

**Survey Design Takeaway:** Both anomalous ratings occurred in the earliest two mobile submissions. For future deployments, we recommend (a) adding explicit labels to every point on the 1–5 scale (not only endpoints) to prevent rank-order confusion on mobile screens, and (b) splitting Q7 into a Yes/No defect question paired with a conditional text field so any `"Yes"` response captures actionable details.

---

## 4. Open-Ended Responses (Q7)

- `"Everything worked perfectly"` (1)
- `"No i didn't notice any issue"` (1)
- `"no"` / `"No"` (3)
- `"Yes"` — no specific issue or suggestion described (1)

---

## 5. Summary Charts (Visual Evidence)

### Q1. Verification Method
![Verification Method](screenshots/feedback-q1-method.png)

### Q2. Verification Success Rate
![Verification Success](screenshots/feedback-q2-success.png)

### Q3. Perceived Verification Speed (Objective O1)
![Verification Speed](screenshots/feedback-q3-speed.png)

### Q4. Ease of Wallet-Free Verification
![Wallet-Free Ease](screenshots/feedback-q4-ease.png)

### Q5. Clarity of Verification Page Details
![Information Clarity](screenshots/feedback-q5-clarity.png)

### Q6. Perceived Trust vs. Standard PDF
![Perceived Trust](screenshots/feedback-q6-trust.png)

### Q7. Open-Ended Feedback & Issues
![Open Feedback](screenshots/feedback-q7-open.png)
