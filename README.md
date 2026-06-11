# DAM - Defense Against Misinformation

A scalable, production-ready frontend interface for analyzing and verifying digital claims, suspicious links, and potential misinformation.

---

## Overview

This application evaluates user-submitted text (SMS, WhatsApp forwards, emails) against a mock database of threat signatures to determine if the message is **Safe**, **Misinformation / Warning**, or **High Risk**. It features a modern, dark-mode-first "Verdict-first UX" where risk signs are highly visible and easy to interpret.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **UI Architecture:** React Components with responsive, mobile-first design

---

## Features

- **Dynamic Analysis Interface:** Terminal-style animated loading sequences for processing states.
- **Verdict Cards:** Adaptive styling that reacts to `HIGH RISK`, `WARNING`, and `SAFE` intelligence outcomes.
- **Mock Threat Database:** Pre-configured with 6 real-world examples ranging from fake government tax notices to verified Amazon deliveries.

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
