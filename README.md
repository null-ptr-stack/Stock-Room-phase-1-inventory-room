# Stock Room – Phase 1: Inventory Core

A team project to build the core inventory modules for a stock-room management system.

## Project Overview

Phase 1 focuses on the Inventory Core and divides the work into modules so each team member can develop, test, and integrate their assigned responsibilities.

This repository is used for version control, collaboration, and integration of the project modules.

## Team Members and Responsibilities

| Team Member | Assigned Modules |
|---|---|
| Abhijith K S | Organisation Module, Item Master Module |
| Sayan | Ledger Module, Counts Module |
| Naliswa | Receiving Module, Transfers Module |
| Gaurav | Live Updates Module, Data Loader Module |

All team members are responsible for understanding their requirements, developing their assigned modules, testing their work, and coordinating during integration.

## Stock Movement Ledger API

The `docs/` folder contains the **Stock Movement Ledger API – Technical Specification & Implementation Guide**.

The design uses an append-only event ledger. Instead of overwriting a stock counter, each stock change is recorded as a separate movement. Current stock is calculated by summing the movement quantities for an item at a site.

### Main design points

- **Append-only ledger:** movements are recorded as events; update and delete operations are not exposed.
- **Signed quantities:** positive values represent stock coming in; negative values represent stock going out.
- **Audit information:** each movement stores an actor and a server-generated creation timestamp.
- **Derived stock:** stock on hand is calculated using `SUM(quantity)` for the requested item and site.
- **Database index:** a composite index on `item` and `site` supports stock queries.

### Technology stack described in the specification

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Zod validation
- Vitest and Supertest for integration testing

> Note: The document in `docs/` is the technical specification and implementation guide. It does not, by itself, mean that all API source code has already been added or deployed in this repository.

## API Endpoint Summary

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/movements` | Record a stock movement |
| `GET` | `/api/movements` | Retrieve movement history |
| `GET` | `/api/stock-on-hand?item=...&site=...` | Calculate stock on hand |
| `PUT` / `PATCH` | `/api/movements/:id` | Not allowed; movements are immutable |
| `DELETE` | `/api/movements/:id` | Not allowed; movements are immutable |

### Example stock calculation

If an item has movements of `+100`, `-35`, and `+10` at the same site:

`100 - 35 + 10 = 75`

The resulting stock on hand is **75**.

## Documentation

- [Stock Movement Ledger API – Specification and Implementation Guide](docs/Stock_Movement_Ledger_API_Spec_and_Implementation.docx)

## Suggested Project Structure

As the project grows, keep implementation files organized by module. The following is a suggested structure; folders should be added when their code is available.

```text
.
├── docs/
│   └── Stock_Movement_Ledger_API_Spec_and_Implementation.docx
├── src/
│   ├── lib/
│   ├── routes/
│   └── services/
├── prisma/
│   └── schema.prisma
├── tests/
└── README.md
```

## Setup and Development

The attached specification describes a Node.js, TypeScript, Express, and Prisma implementation. Once the application source code and `package.json` are added, use the actual scripts and environment configuration defined by that project.

Typical setup steps for that stack are:

1. Install Node.js (LTS) and PostgreSQL.
2. Install project dependencies using `npm install`.
3. Configure `DATABASE_URL` in a local `.env` file.
4. Apply Prisma migrations using the migration instructions in the project.
5. Run the development and test scripts defined in `package.json`.

Do not commit `.env` files, database passwords, API keys, or other secrets.

## Team Collaboration

- Use GitHub for version control and collaboration.
- Work on assigned modules and communicate changes with the team.
- Test module changes before integration.
- Use clear commit messages describing each change.

## Current Status

This repository contains the Phase 1 team allocation and the Stock Movement Ledger API technical specification. Implementation status should be updated as source code and tests are added.

---

**Project:** Stock Room – Phase 1: Inventory Core
