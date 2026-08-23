# Supplier Evidence Control Exception Waiver Platform
## The Problem
Supplier control exceptions can be accepted without durable justification or proof that an authorized approver reviewed the risk.
## The Solution
This platform grants a waiver only when the justification is documented and an authorized approver is recorded for the exception.
## Live Demo and Tech Stack
Run the Node.js and Express service locally at `http://localhost:50500/health`. The stack uses Node.js, Express, Vitest, and GitHub Actions.
## Local Setup and Run Instructions
```bash
npm install
npm test
npm start
curl http://localhost:50500/health
```
## System Documentation
### System Architecture Diagram
```mermaid
flowchart LR
  Manager --> API[Express API]
  API --> Registry[Waiver registry]
  Registry --> Status[Waiver status]
```
### Entity Relationship Diagram
```mermaid
erDiagram
  SUPPLIER ||--o{ CONTROL_WAIVER : requests
  CONTROL ||--o{ CONTROL_WAIVER : waived_for
  CONTROL_WAIVER { string id boolean justificationDocumented boolean authorizedApprover string status string requestedBy }
```
### Data Flow Diagram
```mermaid
flowchart TD
  Justification[Document justification] --> Rule[Evaluate waiver rule]
  Authorization[Confirm authorized approver] --> Rule
  Rule --> Record[Store waiver record]
```
### Use Case Diagram
```mermaid
flowchart LR
  Manager[Control manager] --> Request[Request exception waiver]
  Approver[Authorized approver] --> Review[Review justification]
  Governance[Governance team] --> Register[Register waiver decision]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant M as Manager
  participant API as API
  participant W as Waiver registry
  M->>API: POST exception waiver
  API->>W: evaluate justification and authority
  W-->>API: waiver status
  API-->>M: 201 Created
```
## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

