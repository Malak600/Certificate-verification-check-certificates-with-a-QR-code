# Use cases

![CertiChain use case diagram](diagrams/use-case-diagram.svg)

*Also available as [PNG](diagrams/use-case-diagram.png) for slides.*

## Actors

| Actor | Who | How they use CertiChain |
|---|---|---|
| Event organiser | IKU Computer Club, using the club wallet (`ISSUER_ROLE`) | `web/issue.html` with MetaMask |
| Contract owner | The wallet that deployed the contract (`DEFAULT_ADMIN_ROLE`) | Etherscan "Write contract" (`grantRole` / `revokeRole`) |
| Certificate holder | An attendee of a club event | Receives the PDF, shares it or its check link |
| Verifier | Anyone who checks a certificate: employer, teacher, another club | `web/verify.html`, no wallet or account needed |
| Ethereum Sepolia (system) | `CertificateRegistry` at `0x7B40B303bD39685Ed6f7A236ff7E8F21D5D6B860` | Stores certificate hashes, issuer roles and revocations |

## Use cases and user stories

| Use case | Actor | Includes | Story |
|---|---|---|---|
| Issue certificates for an event | Event organiser | Upload attendance CSV, Record hashes on the blockchain | S1, S3 |
| Revoke a certificate | Event organiser | Check status on the blockchain (before revoking) | S4 |
| Grant or remove issuer role | Contract owner | | S2 |
| Download certificate PDF with QR code | Certificate holder | | S5 |
| Share the check link | Certificate holder | | S6 |
| Verify by scanning the QR code | Verifier | Check status on the blockchain | S6 |
| Verify by uploading the PDF | Verifier | Check status on the blockchain | S7 |

Only certificate hashes go on the blockchain, never names or e-mail addresses (story S8).
