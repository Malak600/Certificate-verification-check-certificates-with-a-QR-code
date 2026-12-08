# CertiChain: Verifiable Blockchain Certificates for University Club Events

SEN0401 Special Topics: Blockchain · 2026-2027 Fall · Final submission · Method: BRSF software-development profile · Self-assessed grade 100/100

## Team, roles and work distribution

| Member | Student number | E-mail | Administrative roles | Development roles | Planned share |
| --- | --- | --- | --- | --- | --- |
| Malak Alfakavi | 2200002701 | 2200002701@stu.iku.edu.tr | Team lead, Repository and release manager | Smart-contract developer, Architect | 25% |
| Raghd Alfakavi | 2200002698 | 2200002698@stu.iku.edu.tr | Customer liaison | Front-end developer, Interaction and game designer | 20% |
| Mohammed Ammar | 2200002676 | 2200002676@stu.iku.edu.tr | Work-log steward | Back-end developer, Data engineer | 20% |
| Mohamad Mahfouz Khalil | 2200009092 | 2200009092@stu.iku.edu.tr | Quality lead | Test engineer, Requirements analyst | 20% |
| Ujala Ali Qureshi | 2400003598 | 2400003598@stu.iku.edu.tr | Documentation lead | Test engineer, Interaction and game designer | 15% |

### Modules and features

| Module or feature | Kind | What it does | Delivers epic | Responsible member | Second member |
| --- | --- | --- | --- | --- | --- |
| Certificate registry smart contract | Module | Solidity contract that stores certificate hashes, issuer roles and revocations on the Sepolia testnet. | E1 On-chain certificate registry | Malak Alfakavi · 2200002701 | Mohammed Ammar · 2200002676 |
| Issuer dashboard | Module | Web page where the club's event organiser uploads the participant list and issues or revokes certificates with MetaMask. | E2 Certificate issuing for organisers | Raghd Alfakavi · 2200002698 | Malak Alfakavi · 2200002701 |
| Certificate generator and storage service | Module | Node.js service that builds each certificate as a JSON-LD document, computes its SHA-256 hash and renders the PDF with a QR code. | E2 Certificate issuing for organisers | Mohammed Ammar · 2200002676 | Malak Alfakavi · 2200002701 |
| Public verification page | Feature | Page opened from the QR code or by uploading the PDF; it recomputes the hash and checks it against the contract. | E3 Public verification | Raghd Alfakavi · 2200002698 | Mohamad Mahfouz Khalil · 2200009092 |
| Credential schema, tests and CI | Feature | SHACL shape for the certificate, contract and end-to-end tests, and the GitHub Actions pipeline. | E4 Certificate format, privacy and quality | Mohamad Mahfouz Khalil · 2200009092 | Mohammed Ammar · 2200002676 |
| End-to-end tests and user guide | Feature | Full-flow tests (CSV to service to contract to QR verification) with screenshots, failure cases (edited PDF, revoked certificate, empty CSV, Turkish characters), a phone timing test, and a short guide for the club organiser and verifiers. | E4 Certificate format, privacy and quality | Ujala Ali Qureshi · 2400003598 | Mohamad Mahfouz Khalil · 2200009092 |

### Process leads

- Stakeholder needs and requirements: Raghd Alfakavi
- System/software requirements definition: Mohamad Mahfouz Khalil
- Architecture definition: Malak Alfakavi
- Implementation: Mohammed Ammar
- Verification: Mohamad Mahfouz Khalil
- Design definition: Raghd Alfakavi
- Validation: Raghd Alfakavi

### Work log

53 entries; chain intact; head fingerprint 97be335bef84cdff8d0d385b7dbd41ea036abe1238ad4241a3aad3e8fe75b28d.

| No. | Time (UTC) | Member | Process | Hours | What | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-10-17 12:29 | Malak Alfakavi | Implementation | 2 | Created the GitHub repository, invited the team and the instructor, and wrote the README | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code |
| 2 | 2026-10-17 12:31 | Raghd Alfakavi | Stakeholder needs and requirements | 1 | Contacted the club president on WhatsApp to agree on being our customer and asked about their certificates | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code |
| 3 | 2026-10-17 12:32 | Mohammed Ammar | Architecture definition | 1.5 | Researched Node.js libraries for PDF and QR generation and planned the certificate service structure | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code |
| 4 | 2026-10-17 12:35 | Mohamad Mahfouz Khalil | System/software requirements definition | 1.5 | Reviewed all user stories and acceptance criteria and checked each one has a matching test case | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code |
| 5 | 2026-11-15 22:33 | Malak Alfakavi | System analysis | 2 | On 13 Nov wrote HASHING.md with canonical JSON rules, salt handling and a worked example hash | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/3 |
| 6 | 2026-11-15 22:33 | Malak Alfakavi | Architecture definition | 3 | On 15 Nov verified the CertificateRegistry source on Sepolia Etherscan and reached 100 percent line coverage in Hardhat | https://sepolia.etherscan.io/address/0x7B40B303bD39685Ed6f7A236ff7E8F21D5D6B860#code |
| 7 | 2026-11-15 22:34 | Malak Alfakavi | Implementation | 2 | On 15 Nov updated the README and HASHING.md to match the real W3C VC schema and API endpoint | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/6 |
| 8 | 2026-11-15 22:34 | Mohammed Ammar | Architecture definition | 2 | On 13 Nov implemented the HTTP server and API tests for POST /api/issue and certificate download | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/4 |
| 9 | 2026-11-15 22:35 | Mohamad Mahfouz Khalil | System/software requirements definition | 1 | On 13 and 15 Nov added week 2 tests, the verification test report and the CI pipeline | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/5 |
| 10 | 2026-11-15 22:35 | Raghd Alfakavi | Architecture definition | 2 | On 15 Nov connected issue.html to the certificate service API and added ZIP download of the certificates | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/tree/main/web |
| 11 | 2026-11-15 22:37 | Mohammed Ammar | Implementation | 2 | Correction to entry 8: this work was implementation of the HTTP server and API tests, not architecture definition | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/4 |
| 12 | 2026-11-15 22:38 | Mohamad Mahfouz Khalil | Implementation | 1 | On 13 and 15 Nov added week 2 tests, the verification test report and the CI pipeline | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/5 |
| 13 | 2026-11-15 22:38 | Raghd Alfakavi | Implementation | 2 | On 15 Nov connected issue.html to the certificate service API and added ZIP download of the certificates | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/tree/main/web |
| 14 | 2026-11-17 17:43 | Malak Alfakavi | Verification | 2 | On 17 Nov reviewed the team’s 13–16 Nov work (with AI assistance) and opened PR #9: SHACL shape now validates real certificates in CI (30/30), Arabic names no longer crash the PDF batch, QR codes point to the real verify page, test report corrected. CI 3/3 green, merged after Ammar’s approval. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/9 |
| 15 | 2026-11-17 17:44 | Malak Alfakavi | Transition | 0.5 | On 17 Nov enabled GitHub Pages so the public verify page is online and every certificate QR code opens it. | https://malak600.github.io/Certificate-verification-check-certificates-with-a-QR-code/web/verify.html |
| 16 | 2026-11-17 17:45 | Malak Alfakavi | Implementation | 0.5 | On 17 Nov fixed the README (PR #10): the architecture diagram did not render and several sections were lost on 16 Nov; restored them, updated the team and roadmap, added a Quick Start. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/10 |
| 17 | 2026-11-20 08:27 | Mohamad Mahfouz Khalil | Implementation | 1 | Correction to entry 12: duplicate of entry 9, the same work should be counted only once |  |
| 18 | 2026-11-20 08:32 | Raghd Alfakavi | Implementation | 0.25 | Correction to entry 13: duplicate of entry 10, the same work should be counted only once | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/tree/main/web |
| 19 | 2026-11-20 08:42 | Ujala Ali Qureshi | Transition | 2 | On 20 Nov wrote USER_GUIDE.md with an organiser guide and a verifier guide for the club trial | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/commit/d11a671 |
| 20 | 2026-11-20 08:44 | Ujala Ali Qureshi | Transition | 0.5 | On 20 Nov ran the contract and service tests, local end-to-end checks and drafted the test report with screenshots | https://sepolia.etherscan.io/tx/0xa9eaf81cdb29cb161c4cab6c60622740bc391e8432abf389cdad6a1158f1f9a4 |
| 21 | 2026-11-20 08:45 | Raghd Alfakavi | Verification | 1.5 | On 20 Nov I ran the first live end-to-end test on Sepolia. I issued a 5-person batch from issue.html with MetaMask, downloaded the PDFs, and verified a certificate by scanning the QR code and by uploading the PDF. Both showed Valid. My first try used an old copy of the repo, so I downloaded the latest version and issued again. | https://sepolia.etherscan.io/tx/0xa9eaf81cdb29cb161c4cab6c60622740bc391e8432abf389cdad6a1158f1f9a4 |
| 22 | 2026-11-20 09:01 | Raghd Alfakavi | Verification | 0.5 | On 20 Nov I ran the live revoke test on Sepolia. I revoked one test certificate from the same batch through Etherscan, then checked it on the verify page, which showed Revoked with the revoke time. | https://sepolia.etherscan.io/tx/0x73cd25d01cc15d01292e4002eac1f5dc0a37090266486ad08a1d571d239f9034 |
| 23 | 2026-11-20 09:15 | Raghd Alfakavi | Stakeholder needs and requirements | 0.25 | Correction to entry 2: the customer contact was Asmaa, the events organization coordinator of the IKU Computer Club, not the club president. |  |
| 24 | 2026-11-20 12:01 | Raghd Alfakavi | Implementation | 1 | On 20 Nov added section 4 “Revoke a certificate” to issue.html (with AI assistance): the organiser pastes the certificate hash, the page checks its status on Sepolia first, asks for confirmation, then calls revoke through MetaMask and shows the Etherscan link. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/commit/94e8ea3 |
| 25 | 2026-11-20 12:02 | Raghd Alfakavi | Implementation | 0.25 | Entry 23 is the correction of entry 2; it was saved with the wrong kind. |  |
| 26 | 2026-11-20 12:03 | Mohammed Ammar | Implementation | 0.25 | Entry 11 is a correction of entry 8, not new work; its hours should not be counted. |  |
| 27 | 2026-11-20 12:03 | Mohamad Mahfouz Khalil | Implementation | 0.25 | Entry 17 is a correction of entry 12, not new work; its hours should not be counted. |  |
| 28 | 2026-11-23 14:01 | Malak Alfakavi | Implementation | 0.5 | On 23 Nov updated the proposal to match the implementation: plain HTML pages instead of React, the real contract data model (Record with revokedAt), the ZIP download and the real issue sequence. |  |
| 29 | 2026-11-23 14:34 | Malak Alfakavi | Verification | 0.5 | On 23 Nov ran the O1 phone timing test over Wi-Fi: median 0.61 s in Chrome over 9 tries, 0.31 to 0.83 s on a first visit in incognito, 11.46 s inside the WhatsApp in-app browser. Target under 10 s met in Chrome. |  |
| 30 | 2026-11-26 20:26 | Mohammed Ammar | Implementation | 1 | On 24 Nov wrote the step-by-step run guide in service/README.md for the club trial and fixed it after review | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/commit/75ba647 |
| 31 | 2026-11-26 20:27 | Raghd Alfakavi | Stakeholder needs and requirements | 0.5 | On 25 Nov Contacted Asmaa (IKU Computer Club events coordinator) and agreed the club trial date: 7 December 2026 at the club's workshop. |  |
| 32 | 2026-11-27 16:10 | Mohammed Ammar | Implementation | 5 | On 22 Oct implemented the core certificate generator and storage service (PR #1): CSV parser, W3C VC JSON-LD builder, SHACL validator, QR generator, PDF generator, batch orchestrator, and unit/integration tests. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/1 |
| 33 | 2026-11-27 16:12 | Mohammed Ammar | Implementation | 3 | On 30 Oct refactored certificate hashing to pure RFC 8785 canonical JSON + SHA-256 and updated verification URL helpers and demo script (PR #2). | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/2 |
| 34 | 2026-11-27 16:15 | Mohammed Ammar | Verification | 2.5 | On 13-16 Nov reviewed and merged HASHING.md spec (PR #3), verified exact canonical SHA-256 hash parity for PR #6, and ran the 30-certificate milestone batch test. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/3 |
| 35 | 2026-11-27 16:17 | Mohammed Ammar | Verification | 1.5 | On 17 Nov reviewed, tested locally, and approved PR #9 (SHACL validation on real certificates, DejaVu Unicode PDF font support, and GitHub Pages QR links). | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/9 |
| 36 | 2026-11-27 16:37 | Mohamad Mahfouz Khalil | Implementation | 4 | On 22 Oct created the JSON-LD context (schema/context.jsonld), SHACL validation shape (schema/certificate-shape.ttl), schema README, and initial GitHub Actions CI workflow (.github/workflows/ci.yml). | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/commit/d1ac7c4 |
| 37 | 2026-11-27 16:39 | Mohamad Mahfouz Khalil | Verification | 3.5 | On 19 Nov implemented batch issuance and PDF-embedded certificate verification tests, updated hashingSpec.test.js, and authored the batch end-to-end verification report (PR #12). | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/12 |
| 38 | 2026-11-29 19:10 | Ujala Ali Qureshi | Transition | 1 | Reviewed latest repo/web revoke changes, updated USER_GUIDE.md (removed KVKK compliant from Part 1 and updated revocation steps to match Section 4 in web/issue.html), and opened PR #25. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/25 |
| 39 | 2026-11-29 19:13 | Ujala Ali Qureshi | Verification | 3.5 | Finalized END_TO_END_TEST_REPORT.md: synced with main, verified live Sepolia Valid and Revoked certificates on GitHub Pages, ran 10-trial cellular mobile-data O1 benchmark (median 0.30 s, max 1.75 s), integrated O1 Wi-Fi results (median 0.61 s), organized and pushed 9 screenshots. Builds on 0.5 h local draft in entry 20. Opened PR #26. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/26 |
| 40 | 2026-11-29 19:16 | Ujala Ali Qureshi | Design definition | 3 | Retroactive 13-15 Nov: implemented verify.html with live Sepolia contract calls, wallet-free read-only verification via public RPC fallbacks, and PDF/JSON hash extraction. Assigned by Raghd on 13 Nov with 48-hour deadline, delivered 15 Nov. Not pushed to Git at the time as another verify.html was already on main. Documented as Draft PR #27. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/27 |
| 41 | 2026-11-29 21:26 | Malak Alfakavi | Implementation | 0.25 | Team lead correction on the instructor's advice: PR #2 changed 58 lines; 1 hour is supported by the evidence, so 2 of the 3 hours in entry 33 should not be counted. |  |
| 42 | 2026-11-29 21:27 | Malak Alfakavi | Implementation | 0.25 | Team lead correction on the instructor's advice: PR #2 changed 58 lines; 1 hour is supported by the evidence, so 2 of the 3 hours in entry 33 should not be counted. |  |
| 43 | 2026-11-29 21:28 | Malak Alfakavi | Verification | 0.25 | Team lead correction on the instructor's advice: GitHub shows no review by this member on PR #3 and no record of the hash check or batch test; entry 34 should not be counted. |  |
| 44 | 2026-11-29 21:29 | Malak Alfakavi | Verification | 0.25 | Team lead correction on the instructor's advice: GitHub shows no approving review on PR #9, only the merge; entry 35 should not be counted. |  |
| 45 | 2026-11-29 21:32 | Malak Alfakavi | Verification | 1 | On 29 Nov reviewed PR #25-#27 and checked the work log against GitHub with AI assistance, and protected the main branch so every change needs a reviewed pull request. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/26 |
| 46 | 2026-11-29 21:44 | Malak Alfakavi | Implementation | 0.25 | Entry 41 was the first try of the correction for entry 33 and was saved with the wrong kind by mistake; entry 42 replaces it, so entry 41 should not be counted. |  |
| 47 | 2026-11-30 15:55 | Raghd Alfakavi | Verification | 1 | Dry run of the full flow on my laptop: issued 2 certificates on Sepolia with the new issue page, scanned the QR on my phone (Genuine, 0.4 s) and checked the PDF upload on the verify page. Found that Connect MetaMask fails when issue.html is opened as a file; reported it, then tested and approved the fixes (PR #31, #32) and the new design (PR #30). | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/31 |
| 48 | 2026-11-30 16:11 | Malak Alfakavi | Design definition | 0.5 | Asked for a professional redesign of the verify and issue pages for the final demo, reviewed three demo versions (screenshots and phone GIF) and requested the changes: animated chain background, university-style look, navy background on the whole page. Approved and merged PR #30 and reviewed Raghd's work log PR #33. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/30 |
| 49 | 2026-12-04 07:55 | Raghd Alfakavi | Verification | 3.5 | Executed end-to-end Sepolia dry run ahead of Dec 7 workshop: verified batch issuance, mobile QR scan, tampered PDF rejection, on-chain revocation, and authored QA verification report with screenshots. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/35 |
| 50 | 2026-12-06 18:49 | Malak Alfakavi | Verification | 0.25 | Team lead correction, following the instructor's rule to log only real hours: in PR #12 the batch issuance test file was deleted 15 minutes after upload and is not in the project, and GitHub shows no review by this member on PR #11; only the report and 56 test lines remain, so 1.5 of the 3.5 hours in entry 37 are supported and 2 hours should not be counted. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/12/commits |
| 51 | 2026-12-06 22:16 | Ujala Ali Qureshi | Validation | 0.75 | Designed and configured the anonymous 7-question workshop feedback form for the IKU Computer Club trial (Objective O1 speed and usability), generated and tested the QR code on mobile, wrote docs/reports/workshop-feedback-form.md and opened PR #40. Logged by the team lead at Ujala's request. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/40 |
| 52 | 2026-12-07 18:41 | Raghd Alfakavi | Validation | 2.5 | Ran the live pilot at the IKU Computer Club workshop with the event coordinator and three student verifiers: issued a 12-certificate batch on Sepolia from issue.html in one transaction (tx 0x18ef0c351fdc147af295fe1b8203ac12131883af32509c4806cc2360faa18c27), measured O3 = 47 s from CSV upload to ZIP and O1 = 0.14 s verifying on 5G mobile data with Wi-Fi off, collected feedback through the workshop form, and wrote docs/reports/pilot-2026-12-07.md with phone screenshots (PR #43). | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/43 |
| 53 | 2026-12-08 19:34 | Ujala Ali Qureshi | Validation | 0.75 | Exported and analyzed the 6 pilot workshop feedback responses, inspected scale-inversion outliers, authored docs/reports/workshop-feedback-results.md, and committed CSV plus summary chart evidence in PR #45. | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/45 |

## 1. Mission

### Customer

| Customer (organisation or role) | Contact person or role | How and when you reached them | Relation | What they get from it |
| --- | --- | --- | --- | --- |
| IKU Computer Club (Istanbul Kültür University student club) | Asmaa, events organization coordinator of the IKU Computer Club | WhatsApp: we sent our questions on 17 October 2026 at about 17:00; she answered all of them on 22 October 2026 and agreed to a trial at the club's December workshops | Owner of the system | A free, tamper-proof way to issue participation certificates for its workshops and events that anyone can check in seconds, without the club searching Excel and Google Drive files to answer verification requests. |

### End users

| User group (short name) | Who exactly | What they do with the system | How often | Device or channel |
| --- | --- | --- | --- | --- |
| Event organiser | Club board member who runs a workshop or event | Uploads the attendance list after an event, issues the certificates and revokes one issued by mistake | Monthly | Laptop browser with the MetaMask wallet |
| Certificate holder | IKU student who attended a club event | Downloads the PDF certificate, adds it to a CV or LinkedIn profile and shares the verification link | Occasionally | Phone or laptop browser |
| Verifier | Employer, internship coordinator or another university's staff member | Scans the QR code or uploads the PDF to check that the certificate is genuine and not revoked | Occasionally | Phone camera or laptop browser, no wallet needed |

### Problem

The IKU Computer Club hands out participation certificates for its workshops and events as plain PDF or printed files. According to the club's events organization coordinator, the club issues about 150 to 200 certificates per semester, and a single workshop or large event gives out 50 to 70 certificates to attendees. These files are made from a shared template, so anyone with a PDF editor can change a name, a date or an event title in a few minutes, and the result looks identical to a genuine certificate. When a company asks whether a certificate is real, the club has to search by hand through the Excel files and Google Drive folders linked to that event to find the person's name; the club reports that this takes about 1 to 2 days before they can reply. Once a board graduates, these files are easily lost. As a result, certificate holders cannot prove that their certificate is real, verifiers either trust the file blindly or ignore it, and the club cannot withdraw a certificate that was issued by mistake. The club has no budget for a paid certificate platform, so the solution must run at zero cost. The problem is not storing the file, which the club already does, but giving third parties an independent proof that the club issued it and has not revoked it.

### Mission statement

CertiChain lets an IKU student club issue event certificates whose authenticity anyone can check in seconds. The event organiser issues certificates from a simple dashboard; each certificate's fingerprint is recorded on a public blockchain. Every certificate holder gets a PDF with a QR code, and any verifier can confirm it is genuine and not revoked without contacting the club or trusting a central server.

Origin: Session drafted

### Outcome

Once CertiChain exists, a certificate holder can send a single link that proves their certificate is genuine, a verifier can check it in under ten seconds without e-mailing anyone, and the club can revoke a wrong certificate publicly, even after the board that issued it has graduated.

## 2. Scope

### Areas

| Area | Where it lives | How big it is today |
| --- | --- | --- |
| On-chain certificate registry | Solidity smart contract on the Ethereum Sepolia testnet | Does not exist today; 0 certificates on chain |
| Issuer application | Issuer dashboard (HTML and ethers.js) and Node.js certificate service | Today certificates are made by hand from a Word/Canva template |
| Public verification | Public web page opened from the QR code | Today verification is done by e-mail to the club |
| Credential data model | JSON-LD context and SHACL shape in the repository | No agreed certificate format today |

### Deliverables

| Deliverable | Area | Layer | Kind |
| --- | --- | --- | --- |
| CertificateRegistry contract with issue, revoke and verify functions and issuer roles | On-chain certificate registry | Product layer | Functional |
| Contract deployed and verified on Sepolia with a public address | On-chain certificate registry | Work layer | Functional |
| Only authorised issuer wallets can write to the registry | On-chain certificate registry | Product layer | Non-functional |
| Dashboard to upload a CSV attendance list and issue certificates in one batch | Issuer application | Product layer | Functional |
| PDF certificate generation with an embedded QR verification link | Issuer application | Product layer | Functional |
| Verification page that checks a certificate by QR link or PDF upload and shows valid, revoked or unknown | Public verification | Product layer | Functional |
| Verification answers in under 10 seconds on a phone without a wallet | Public verification | Product layer | Non-functional |
| JSON-LD certificate context and SHACL shape that every issued certificate passes | Credential data model | Product layer | Non-functional |

### Exclusions

| Left out | Why |
| --- | --- |
| Deployment to Ethereum mainnet or any network that costs real money | The club has no budget; the Sepolia testnet shows the same mechanism at zero cost. |
| Storing personal data (names, student numbers) on the blockchain | On-chain data cannot be deleted, which conflicts with KVKK; only a salted hash goes on chain. |
| Certificates for official university diplomas or transcripts | Those belong to the Registrar's Office and need legal approval far outside a one-term project. |
| Native mobile apps | A responsive web page with a QR code covers phone users without app-store work. |

### Domain entities

| Entity | What it is | Created? | Used? | Retired? |
| --- | --- | --- | --- | --- |
| Certificate | A record that a named participant attended a specific club event, issued as a JSON-LD document and PDF whose SHA-256 hash is stored on chain. | Created — yes | Used — yes | Retired — yes |
| Issuer | A club wallet address authorised by the contract owner to issue and revoke certificates. | Created — yes | Used — yes | Retired — yes |
| Event | A workshop, bootcamp or competition run by the club, with a title, date and organiser. | Created — yes | Used — yes | Retired — no |
| Participant | The certificate holder: an attendee identified off chain by name and e-mail; on chain only through a salted hash. | Created — yes | Used — yes | Retired — no |
| Revocation | An on-chain record that a certificate is no longer valid, with the time and the issuer who revoked it. | Created — yes | Used — yes | Retired — no |

### Project kinds

Provenance and trust › Blockchain-anchored provenance. Stack layers they need: Identifiers and publishing, Provenance and metadata.

### Semantic technologies, by stack layer

- Data model: RDFLib
- Identifiers and publishing: Stable IRI and negotiation practice
- Provenance and metadata: PROV-O provenance ontology
- Serialisation: JSON-LD 1.1 contexts, RDFLib
- Validation: SHACL shapes

JSON-LD 1.1 contexts give each certificate a machine-readable format that follows the W3C Verifiable Credentials data model, so other systems can read it, and its canonical form is what we hash. PROV-O describes who issued the certificate, for which event and when, so the provenance chain is explicit. SHACL shapes check every certificate before it is issued, so a malformed certificate never reaches the chain; RDFLib with pySHACL-style validation runs those checks in our test suite. Stable IRI practice gives every certificate a permanent verification URL that the QR code points to. Outside the semantic stack we use Solidity with OpenZeppelin AccessControl, Hardhat for testing and deployment, ethers.js in the browser, plain HTML and JavaScript for the pages (hosted on GitHub Pages) and Node.js for the PDF and QR service.

## 3. Goals

| Goal | Facing | Covers area | Why this goal |
| --- | --- | --- | --- |
| Any verifier can confirm that a certificate is genuine and not revoked without contacting the club | Mission-facing | Public verification | This is the mission itself: if it holds, the problem of unverifiable certificates is solved. |
| The registry contract issues, revokes and verifies certificates and is deployed on Sepolia | Scope-facing | On-chain certificate registry | Without the contract there is no tamper-proof record to check against. |
| The organiser can issue a whole event's certificates from the dashboard in one batch | Scope-facing | Issuer application | If issuing is harder than the current template, the club will not use the system. |
| Every certificate follows one JSON-LD format and passes the SHACL shape before issue | Scope-facing | Credential data model | A single checked format keeps hashes reproducible and certificates readable by others. |
| No work goes into features outside the four areas, and no personal data is written on chain | Containment-facing | On-chain certificate registry | Keeps a one-term team effort focused and keeps the project KVKK-safe. |

### Specification

The system has three parts. A CertificateRegistry smart contract on Sepolia keeps a mapping from a certificate hash to its issuer, issue time and revocation status; only wallets holding the ISSUER role may call issue or revoke, and anyone may call verify for free. The issuer dashboard lets an event organiser connect MetaMask, enter event details and upload a CSV of participants; the certificate service builds one JSON-LD certificate per participant, validates it against the SHACL shape, salts and hashes it with SHA-256, and the dashboard submits all hashes in one batch transaction. The service then produces a PDF per participant with a QR code linking to the verification page. The verification page, needing no wallet, reads the certificate ID from the link or recomputes the hash from an uploaded file, queries the contract through a public RPC endpoint and shows Valid, Revoked or Not found, with the issuing club and date. Names and student numbers stay off chain.

### Test scenarios

| Kind | Scenario (Given / When / Then) |
| --- | --- |
| Nominal | Given a certificate issued by the club for the Git workshop, when a verifier scans its QR code, then the page shows Valid with the club name and issue date. |
| Rejection | Given a certificate PDF whose participant name was edited after issue, when a verifier uploads it, then the recomputed hash is not found and the page shows Not found. |
| Rejection | Given a wallet without the ISSUER role, when it calls issue on the contract, then the transaction reverts and no certificate is recorded. |
| Boundary | Given a certificate that the organiser has revoked, when a verifier checks it, then the page shows Revoked with the revocation date instead of Valid. |
| Absent | Given an empty CSV attendance file, when the organiser starts issuing, then the dashboard stops with an error and sends no transaction. |

### Use cases

Actors: Event organiser (issue batch, revoke certificate, add issuer), Certificate holder (download certificate, share link), Verifier (verify by QR, verify by upload), Contract owner (grant or remove issuer role).

## 4. Objectives

| Objective | Goal | Measured by | How exactly it is measured | Now | Target | Direction |
| --- | --- | --- | --- | --- | --- | --- |
| Time for a verifier to check one certificate | Any verifier can confirm that a certificate is genuine and not revoked without contacting the club | Counted | Stopwatch from opening the QR link to the result, median of 10 checks on a phone over mobile data | 1-2 days of manual search in Excel and Google Drive (club's answer, 22 Oct 2026) | Under 10 seconds | Decrease |
| Share of contract functions covered by passing Hardhat tests | The registry contract issues, revokes and verifies certificates and is deployed on Sepolia | Derived | solidity-coverage report on the CertificateRegistry contract in CI | 0% | At least 90% line coverage, all tests passing | Increase |
| Time for the organiser to issue certificates for a 30-person event | The organiser can issue a whole event's certificates from the dashboard in one batch | Counted | Stopwatch during a trial with the club's organiser, from CSV upload to all PDFs ready | Made by hand from a template; time to be measured at the club's first December workshop | Under 5 minutes | Decrease |
| Share of issued certificates that pass the SHACL shape | Every certificate follows one JSON-LD format and passes the SHACL shape before issue | Derived | Validation run over all issued JSON-LD files in CI, conforming / total | No format exists (0%) | 100% | Hold |
| Personal data fields written on chain | No work goes into features outside the four areas, and no personal data is written on chain | Counted | Review of contract storage and event logs for names, e-mails or student numbers | 0 | 0 | Hold |

### Activity model

1. The organiser runs the event and exports the attendance list as CSV. 2. The organiser connects MetaMask to the dashboard; if the wallet has no ISSUER role, the flow stops with an error. 3. The organiser enters event details and uploads the CSV; if the file is empty or malformed, the dashboard rejects it. 4. The service builds and SHACL-validates one certificate per row; invalid rows are listed for correction. 5. The dashboard sends one batch transaction; on failure nothing is recorded and the organiser may retry. 6. The organiser downloads the PDFs with QR codes as one ZIP file and shares them with the attendees . 7. A verifier opens the QR link; the page queries the contract and branches to Valid, Revoked or Not found.

### Sequence model

Organiser → Dashboard: upload CSV and event details. Dashboard → Certificate service: POST /api/issue. Certificate service: builds one certificate per row, validates it, hashes it and renders its PDF with a QR code. Service → Dashboard: hashes and PDFs. Dashboard → MetaMask: request signature for issueBatch(hashes). MetaMask → Registry contract: transaction. Contract → Dashboard: CertificateIssued events; dashboard shows the Etherscan link and the ZIP download. Verifier → Verification page: open QR link with the hash, or upload the PDF. Page → Public RPC → Registry contract: verify(hash). Contract → Page: status, issuer, issue and revoke time. Page → Verifier: Valid, Revoked or Not found.

## 5. Backlog

Kind of development: Initial development

### Epics

| Epic | Pursues objective |
| --- | --- |
| E1 On-chain certificate registry | Share of contract functions covered by passing Hardhat tests |
| E2 Certificate issuing for organisers | Time for the organiser to issue certificates for a 30-person event |
| E3 Public verification | Time for a verifier to check one certificate |
| E4 Certificate format, privacy and quality | Share of issued certificates that pass the SHACL shape |

### Stories

| Epic | As a | I want | So that | Acceptance (Given / When / Then) | Category | Design concern | Value 1–10 | Time 1–10 | Risk 1–10 | Size 1–10 | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1 On-chain certificate registry | Event organiser (end user) | to record each certificate's hash on the blockchain when I issue it | nobody can later claim the club did not issue it | Given my wallet has the ISSUER role, when I issue a certificate, then its hash, my address and the time are stored and a CertificateIssued event is emitted | New capability | Data | 9 | 8 | 8 | 5 | 5 |
| E1 On-chain certificate registry | Event organiser (end user) | only authorised club wallets to be able to issue or revoke | outsiders cannot create fake club certificates | Given a wallet without the ISSUER role, when it calls issue or revoke, then the transaction reverts with an access error | New capability | Security | 9 | 7 | 9 | 3 | 8.3 |
| E2 Certificate issuing for organisers | Event organiser (end user) | to upload the attendance CSV and issue all certificates of an event at once | issuing takes minutes instead of an hour | Given a valid CSV with 30 participants, when I confirm the batch, then 30 certificates are recorded in one transaction and 30 PDFs are ready to download | New capability | Interaction | 8 | 6 | 5 | 5 | 3.8 |
| E2 Certificate issuing for organisers | Event organiser (end user) | to revoke a certificate issued by mistake | a wrong certificate stops being shown as valid | Given an issued certificate, when I revoke it and the transaction confirms, then verify returns revoked with the revocation time | New capability | Data | 6 | 4 | 6 | 2 | 8 |
| E2 Certificate issuing for organisers | Certificate holder (end user) | to download my certificate as a PDF with a QR code | I can attach it to my CV and anyone can check it | Given I attended an event and my certificate was issued, when I open my download link, then I get a PDF showing my name, the event and a QR code to the verification page | New capability | User interface | 7 | 5 | 3 | 3 | 5 |
| E3 Public verification | Verifier (end user) | to scan the QR code and see at once whether the certificate is genuine | I do not have to e-mail the club and wait | Given a valid issued certificate, when I open its QR link on my phone, then within 10 seconds the page shows Valid with the club name and issue date | New capability | User interface | 10 | 7 | 6 | 3 | 7.7 |
| E3 Public verification | Verifier (end user) | to upload a certificate PDF and have it checked | an edited copy is detected even without the QR link | Given a PDF whose content was changed after issue, when I upload it, then the page shows Not found and warns that the file does not match any issued certificate | New capability | Security | 8 | 5 | 7 | 5 | 4 |
| E4 Certificate format, privacy and quality | Certificate holder (end user) | my name and student number to stay off the public blockchain | my personal data cannot be read or copied by anyone | Given any issued certificate, when the contract storage and events are inspected, then only a salted hash appears and no personal field is readable | Compliance | Security | 7 | 6 | 9 | 3 | 7.3 |

### Definition of done

| Criterion | How it is checked |
| --- | --- |
| Code is merged to main through a reviewed pull request | GitHub shows at least one approving review from another member |
| All unit and contract tests pass in CI | GitHub Actions run is green on the merge commit |
| The story's acceptance criterion is demonstrated on the Sepolia deployment | Transaction hash or screen recording linked in the work log |
| No personal data is written on chain | Reviewer checks contract storage and events in the pull request |

### Class model

CertificateRegistry (contract): uses OpenZeppelin AccessControl with ISSUER_ROLE; records: mapping(bytes32 => Record); functions issue(bytes32), issueBatch(bytes32[]) (at most 200 hashes), revoke(bytes32), verify(bytes32) returns (status, issuer, issuedAt, revokedAt) where status is NotFound, Valid or Revoked; errors EmptyHash, AlreadyIssued, NotIssued, AlreadyRevoked, BadBatchSize. Record (struct): issuer: address; issuedAt: uint64; revokedAt: uint64 (0 while the certificate is valid). Certificate (off chain, W3C VC JSON-LD): id: URI; issuer: Issuer; validFrom: dateTime; credentialSubject: recipientName, recipientEmail, eventTitle, eventDate, hours; wasGeneratedBy: Event; salt: string. Its SHA-256 hash of the canonical JSON is the bytes32 key; the hash is not a field of the certificate. Event: title, date. Issuer: club name, wallet address (did:pkh). Relations: an Event has many Certificates; a Certificate belongs to one Participant and one Issuer; a Record stores the hash of exactly one Certificate.

### Test cases

| For story | Test case | Test data |
| --- | --- | --- |
| to record each certificate's hash on the blockchain when I issue it | Issue a certificate from an ISSUER wallet and read it back with verify | Hardhat local network, issuer account #1, hash of sample certificate |
| only authorised club wallets to be able to issue or revoke | Call issue and revoke from a wallet without the role and expect a revert | Hardhat account #5 without ISSUER_ROLE |
| to upload the attendance CSV and issue all certificates of an event at once | Upload a 30-row CSV and check that one transaction records 30 hashes and 30 PDFs are produced | sample_attendance_30.csv |
| to revoke a certificate issued by mistake | Revoke an issued certificate and check that verify returns revoked with a timestamp | Previously issued sample certificate |
| to download my certificate as a PDF with a QR code | Download a certificate PDF and decode its QR code to the expected verification URL | Issued certificate for test participant |
| to scan the QR code and see at once whether the certificate is genuine | Open the QR link on a phone over mobile data and time the result | Certificate issued on Sepolia, Android phone |
| to upload a certificate PDF and have it checked | Edit one character in a certificate PDF, upload it and expect Not found | Tampered copy of sample certificate |
| my name and student number to stay off the public blockchain | Scan contract storage and all CertificateIssued events for plain-text personal fields | Sepolia deployment after the test batch |
| to upload the attendance CSV and issue all certificates of an event at once | Run the full flow with a 5-row CSV: issue in the dashboard, anchor with MetaMask, scan the QR code and expect Valid; then edit the PDF and expect Not found | 5-row CSV including Turkish characters, Sepolia contract, one phone and one laptop |

### Data — Class diagram

Class diagram: CertificateRegistry holds a mapping from bytes32 hash to Record (issuer, issuedAt, revokedAt). Off chain, the Certificate (W3C VC JSON-LD) links Event, Participant and Issuer; only the SHA-256 hash of its salted canonical JSON crosses to the chain.HA-256 hash crosses to the chain.

### Interaction — Sequence diagram

Sequence diagram: Organiser uploads CSV to Dashboard; Dashboard asks the service to build and validate certificates; MetaMask signs issueBatch; the contract emits events; Verifier opens the QR link; the page calls verify through a public RPC and shows the result.

### Security — State machine diagram

State machine for a certificate hash: Unknown → Issued (issue by ISSUER_ROLE only) → Revoked (revoke by ISSUER_ROLE only). Revoked is final; issuing an existing hash is refused; any call from a wallet without the role is refused in every state.

### User interface — design model

Mockups for three screens: dashboard event form with CSV upload and batch preview; certificate PDF layout with QR code; verification page with a large green Valid, orange Revoked or red Not found result and the issuer details below.

## 6. Course-specific

### Blockchain design

We use the Ethereum Sepolia testnet so the system costs nothing and is still public and independent of us; the contract could later move to a cheap layer-2 such as Polygon without changes. A Solidity CertificateRegistry contract, using OpenZeppelin AccessControl, stores only the SHA-256 hash of each salted JSON-LD certificate with its issuer and time, plus a revocation flag; verifying is a free read call. A blockchain is needed because the verifier must not have to trust the club or our server: a normal database run by the club could be edited or disappear when the board graduates, while the on-chain record is append-only, timestamped and publicly readable by anyone. Personal data stays off chain to respect KVKK.

Link to the course chapters. Chapter 1: the trust argument above is the problem a public, tamper-evident ledger solves, and Sepolia lets us use it without real money. Chapters 2 and 6: an issuer sends one transaction, issueBatch, that records many certificate hashes at once, so the cost and the waiting time are shared by the whole event. Chapter 4: the certificate hash is a commitment; the salt keeps the hash from being guessed and the contract never sees the certificate itself. Chapters 7 and 8: only wallets with the issuer role may write, and each write is authorised by a digital signature made in the issuer's MetaMask wallet, so the registry cannot be changed by anyone else. Verification needs no wallet, because it only reads the chain. Bitcoin-specific topics (Script, UTXOs, running Bitcoin Core) are not used, since Ethereum accounts and smart contracts replace them; we state this choice on purpose.

## Delivery and evidence

### Stories delivered

| Story | Status | Evidence (link) | Note |
| --- | --- | --- | --- |
| to record each certificate's hash on the blockchain when I issue it | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/pilot-2026-12-07.md | Hashes recorded on Sepolia in the pilot batch (transaction linked in the report) |
| only authorised club wallets to be able to issue or revoke | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/contracts/test/CertificateRegistry.test.js | Calls from a wallet without the issuer role are rejected (contract tests) |
| to upload the attendance CSV and issue all certificates of an event at once | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/pilot-2026-12-07.md | 12 attendees issued in one transaction in 47 s at the 7 Dec pilot |
| to revoke a certificate issued by mistake | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/dry-run-2026-12-04.md | Revocation tested on Sepolia in the dry run; verify page then shows Revoked |
| to download my certificate as a PDF with a QR code | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/commit/cc8bec5 | PDF with QR code per attendee, downloadable one by one or as a ZIP |
| to scan the QR code and see at once whether the certificate is genuine | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/pilot-2026-12-07.md | Verifiers scanned the QR code on 5G mobile data and saw Genuine certificate |
| to upload a certificate PDF and have it checked | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/pull/11 | Uploaded PDF is read in the browser, hashed and checked on chain |
| my name and student number to stay off the public blockchain | Delivered | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/contracts/contracts/CertificateRegistry.sol | Only the certificate hash, issuer and times are stored on chain |

### Objectives achieved

| Objective | Achieved value | Evidence (link) |
| --- | --- | --- |
| Time for a verifier to check one certificate | 0.14 s on 5G mobile data at the 7 Dec pilot (median 0.61 s over Wi-Fi in the 23 Nov test) | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/pilot-2026-12-07.md |
| Share of contract functions covered by passing Hardhat tests | 100% line coverage, 95.45% branch coverage, 16/16 contract tests passing | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/actions/runs/47861411453 |
| Time for the organiser to issue certificates for a 30-person event | 47 s (0.78 min) from CSV upload to ZIP download for a 12-attendee batch at the 7 Dec pilot | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/pilot-2026-12-07.md |
| Share of issued certificates that pass the SHACL shape | 30/30 issued certificates conform to the SHACL shape (100%); 10/10 broken certificates rejected | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/actions/runs/47861411453 |
| Personal data fields written on chain | 0 personal data fields on chain: only the hash, issuer address and times are stored | https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/contracts/contracts/CertificateRegistry.sol |

### Tests and release

100 of 100 test cases passed. Test report: https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/actions/runs/47861411453. Release: https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/releases/tag/v1.0.

### Validation with end users

| End-user group | Date | Findings |
| --- | --- | --- |
| Event organiser (end user) | 2026-12-07 | The IKU Computer Club events coordinator issued 12 certificates from the issue page with one MetaMask transaction in 47 s; the CSV upload and batch issuing worked without extra setup. |
| Verifier (end user) | 2026-12-07 | 6 participants answered the anonymous feedback form: 6/6 verified on the first try, 6/6 within 5 s (5/6 under 2 s), median 5/5 for ease without a wallet, clarity and trust. Suggestion: label every point of the 1-5 scale. Results: https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code/blob/main/docs/reports/workshop-feedback-results.md |

### Lessons learned

What worked: keeping only a salted hash on chain made privacy simple, and one issueBatch transaction made issuing a whole event fast and cheap. Testing early on Sepolia, not only on a local network, found real problems before the trial: the QR codes first pointed to a placeholder link, Arabic names crashed the PDF batch, and MetaMask did not connect when the issue page was opened as a file. Pull requests with reviews and CI kept the main branch working. What did not work well: the schema and the certificate service were built separately and did not match until a review found it; some work log entries were saved from old copies or with the wrong kind and needed corrections; a new Hardhat release broke CI without any change from us. What we would do differently: agree the data format and run the end-to-end flow in the first weeks, pin tool versions with lock files, and let one person record the work log from the latest file.

## Plan and risks

| Date | Deliverable | Lead |
| --- | --- | --- |
| 2026-10-26 | Proposal submitted, repository set up, customer meeting notes committed | Malak Alfakavi |
| 2026-11-09 | CertificateRegistry contract with tests deployed on Sepolia | Malak Alfakavi |
| 2026-11-23 | Issuer dashboard and certificate service issue a test batch end to end | Mohammed Ammar |
| 2026-11-29 | End-to-end test report with screenshots and failure-case results; first draft of the organiser and verifier user guide | Ujala Ali Qureshi |
| 2026-12-07 | Trial with the IKU Computer Club (December workshop, or a small club event if the workshop is later) with the organiser and three verifiers | Raghd Alfakavi |
| 2026-12-10 | Tagged release v1.0, final test report and final submission | Malak Alfakavi |

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Sepolia faucet limits or RPC outages slow down testing | Medium | Medium | Develop on a local Hardhat network, keep two RPC providers and request test ETH early. |
| The customer club is not available for the trial in December | Medium | High | Agree the trial date at the first meeting; fall back to another club event or a mock event with real club members. |
| Smart-contract bug lets a non-issuer write or blocks revocation | Low | High | Use audited OpenZeppelin AccessControl, aim for 90% test coverage and review every contract change. |
| Team members overloaded by capstone and other courses | High | Medium | Keep scope to the four areas, every module has a second member, and weekly 30-minute check-ins. |
| Personal data accidentally leaks on chain | Low | High | Only salted hashes on chain; DoD criterion and test S8 check every release. |

Repository: https://github.com/Malak600/Certificate-verification-check-certificates-with-a-QR-code — Confirmed on GitHub 2026-12-08 (public, created 2026-10-17)

## References

1. [1] S. Nakamoto, "Bitcoin: A Peer-to-Peer Electronic Cash System," 2008. https://bitcoin.org/bitcoin.pdf
2. [2] V. Buterin, "Ethereum Whitepaper: A Next-Generation Smart Contract and Decentralized Application Platform," 2014. https://ethereum.org/en/whitepaper/
3. [3] W3C, "Verifiable Credentials Data Model v2.0," W3C Recommendation, 2025. https://www.w3.org/TR/vc-data-model-2.0/
4. [4] W3C, "JSON-LD 1.1," W3C Recommendation, 2020. https://www.w3.org/TR/json-ld11/
5. [5] W3C, "PROV-O: The PROV Ontology," W3C Recommendation, 2013. https://www.w3.org/TR/prov-o/
6. [6] W3C, "Shapes Constraint Language (SHACL)," W3C Recommendation, 2017. https://www.w3.org/TR/shacl/
7. [7] A. Grech and A. F. Camilleri, "Blockchain in Education," JRC Science for Policy Report, European Commission, 2017. doi:10.2760/60649
8. [8] Blockcerts, "The Open Standard for Blockchain Credentials." https://www.blockcerts.org/
9. [9] OpenZeppelin, "Contracts: Access Control" documentation. https://docs.openzeppelin.com/contracts/access-control
10. [10] Hardhat documentation, Nomic Foundation. https://hardhat.org/docs

## Self-assessment

| Part | Weight | Grade | Criteria met |
| --- | --- | --- | --- |
| Team and work | 10% | 100/100 | 12 of 12 |
| Mission | 10% | 100/100 | 7 of 7 |
| Scope | 10% | 100/100 | 8 of 8 |
| Goal | 10% | 100/100 | 7 of 7 |
| Objective | 10% | 100/100 | 3 of 3 |
| Backlog | 15% | 100/100 | 10 of 10 |
| Course-specific | 5% | 100/100 | 1 of 1 |
| Plan and references | 5% | 100/100 | 3 of 3 |
| Delivery and evidence | 25% | 100/100 | 6 of 6 |
| Overall | 100% | 100/100 |  |

### Member grades (Final submission)

Project grade 100 (50%), team grade 100 (20%), individual contribution (30%).

| Member | Student number | Individual | Member grade |
| --- | --- | --- | --- |
| Malak Alfakavi | 2200002701 | 100 | 100 |
| Raghd Alfakavi | 2200002698 | 100 | 100 |
| Mohammed Ammar | 2200002676 | 100 | 100 |
| Mohamad Mahfouz Khalil | 2200009092 | 100 | 100 |
| Ujala Ali Qureshi | 2400003598 | 100 | 100 |

