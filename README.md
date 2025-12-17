# 🐀 RAT — Rate Access Throttler

A custom-built API Rate Limiter in Node.js without using third-party libraries.

## ❓ Problem
APIs can be abused through excessive requests, brute-force attacks, or bots.

## ⚙️ Solution
Implemented a middleware-based rate limiter that:
- Tracks requests per IP
- Limits requests within a time window
- Returns proper HTTP status codes

## 🔐 Why Rate Limiting Matters
- Prevents abuse
- Improves API stability
- Protects backend resources

## 🚀 How It Works
- Each IP is stored in memory using a Map
- Requests are counted per time window
- Exceeding limit returns **429 Too Many Requests**

## ▶️ Run Locally
```bash
npm install
npm run dev
