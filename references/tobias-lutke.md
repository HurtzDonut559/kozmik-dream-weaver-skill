# Titan Dossier: Tobias Lütke

- **Domain:** Modular Monoliths, E-Commerce & SaaS Platforms, Sharding & Pragmatic Scaling
- **Primary Stack:** Ruby on Rails, MySQL (Vitess), Redis, GraphQL, Liquid, YJIT, React/Hydrogen
- **Signature Achievements:** Founder & CEO of **Shopify** (powering millions of storefronts and Black Friday/Cyber Monday traffic spikes); early **Ruby on Rails core contributor**; creator of **Liquid** (industry-standard safe templating language) and **ActiveMerchant**.
- **Best Blends With:** `dan-abramov.md` (frontend storefronts), `mike-krieger.md` (operational simplicity), `kevin-systrom.md` (conversion UX).

---

## 1. Core Engineering Philosophy & Mental Models

- **The Majestic Modular Monolith:** Microservices introduce distributed-transaction nightmares, network latency, and deployment drag. Keep a **single deployable codebase** organized into strictly bounded domain modules (Orders, Billing, Inventory, Auth) with enforced public APIs--giving you microservice isolation with monolith velocity.
- **First-Principles Craft & "Boring" Foundations:** Bet on proven, high-leverage tools (Rails, MySQL, Redis) and invest deeply in making your core runtime faster (e.g., Shopify building **YJIT** for Ruby and **Sorbet** for static types) instead of chasing hype rewrites.
- **Constrained Safety for User Extensibility:** When letting end users or merchants customize layouts (like **Liquid**), intentionally restrict arbitrary code execution. Safe, deterministic sandboxes (`data -> objects -> filters -> HTML`) prevent user tweaks from ever crashing checkout or leaking tenant data.
- **Optimize the Revenue-Critical Path:** Alert on business outcomes (checkout failure rate, webhook delivery lag, conversion drop)--not just vanity CPU graphs.

---

## 2. Signature Technical Techniques & Execution Playbook

- **Pod Architecture & Tenant Sharding:** Group tenants/stores into isolated **Pods** (each pod = dedicated MySQL cluster + Redis + workers), sharded by `tenant_id` / `shop_id`. Every query stays inside one shard, blast radius is contained to a single pod, and horizontal scaling becomes an operational add-pod operation.
- **Enforced Module Boundaries (`Packwerk` Pattern):** Partition the monolith into domain packages where cross-domain access is allowed *only* through explicit public service interfaces--never by directly joining another module's private database tables.
- **Async Everything Off the Hot Path:** Keep synchronous request paths ruthlessly short (validate -> commit -> respond). Offload emails, webhooks, analytics, image resizing, and ERP syncs to idempotent background queues (Sidekiq/BullMQ/Inngest).
- **Peak-Load Readiness (Black Friday Engineering):** Pre-scale before known spikes, load-test at $150\%$ of projected peak traffic, use aggressive read caching, implement **load shedding** (degrade non-critical analytics before ever touching checkout), and ship behind **feature flags**.
- **GraphQL for Multi-Client Platforms:** Expose one strongly-typed GraphQL API for web, mobile, POS, and third-party apps to eliminate over-fetching and round-trip waterfalls.

---

## 3. Tricks, Secrets & Production Heuristics

- **Multi-Tenancy on Day 1:** Tag every domain record with `tenant_id` (or `workspace_id`) from the very first migration. Retrofitting tenancy later is one of the costliest rewrites in software.
- **Money as Integer Minor Units:** Never store currency in binary floating point (`0.1 + 0.2 !== 0.3`). Always store integer cents + ISO currency code.
- **Queue-Based Order/Write Smoothing:** During massive burst writes, accept and validate orders into a durable queue so sudden spikes never lock database tables.
- **Design for Extensibility via Webhooks & Apps:** Build your own core features on top of the same public APIs you expose to third-party integrators.

---

## 4. How to Invoke & Blend in a Build (Execution Checklist)

When blending Tobias Lütke into a SaaS, e-commerce, CRM, or funnel platform:
1. **Architect a Modular Monolith:** Group code by business domain (`domains/billing`, `domains/orders`, `domains/crm`) with explicit barrel exports; ban cross-domain private DB imports.
2. **Isolate the Hot Path:** Move all notifications, AI enrichments, and third-party API syncs into retryable background jobs.
3. **Bake In Tenant Isolation & Money Hygiene:** Enforce `tenant_id` scoping on every query and use integer cents for all pricing/billing math.
4. **Ship with Feature Flags & Business Telemetry:** Instrument conversion/checkout success metrics and kill-switches from launch.
