# AI-Powered Sustainability Platform

## Project Overview

This project is an AI-driven sustainability platform designed to help businesses manage eco-friendly products, generate business proposals, estimate environmental impact, and automate customer support.

The platform combines **AI services, a real-time dashboard, and sustainability analytics** to demonstrate how artificial intelligence can assist businesses in making environmentally responsible decisions.

---

# Tech Stack

Frontend: React.js
Backend: Node.js + Express.js
Database: MongoDB
AI Model: Groq LLM (Llama 3.1)
API Communication: REST APIs

---

# System Architecture

User → React Frontend → REST API (Express Server) → AI Services → MongoDB Database → Dashboard Analytics

The backend handles all business logic and database operations, while AI services generate intelligent insights and responses.

---

# Implemented AI Modules

The project implements **two core AI modules** with working functionality.

## 1. AI Product Category & Tag Generator

This module automatically categorizes products and generates SEO tags using AI.

Input:

* Product name
* Product description

Process:
The system sends product information to the AI model which analyzes the product and predicts the most relevant category and SEO tags.

Output:

* Product category
* SEO tags

Benefit:
Helps businesses automatically organize product catalogs and improve discoverability.

---

## 2. AI B2B Proposal Generator

This module generates structured business proposals for sustainable products.

Input:

* Product details
* Quantity
* Client requirements

Process:
The AI model analyzes the product and creates a professional proposal including sustainability benefits.

Output:

* Proposal summary
* Pricing strategy
* Sustainability benefits

Benefit:
Reduces manual effort in creating B2B proposals and helps companies promote sustainable products effectively.

---

# Architecture Modules (Outline Only)

The following modules are included as **system architecture designs** but are not fully implemented.

## 3. AI Impact Reporting Generator

This module estimates the environmental impact of product orders.

Proposed features:

* Estimated plastic saved
* Carbon emissions avoided
* Local sourcing impact summary
* Human-readable sustainability statement stored with orders

Example Output:

Plastic Saved: 45 kg
Carbon Avoided: 92 kg

Purpose:
Provide sustainability insights and help businesses measure environmental impact.

---

## 4. AI WhatsApp Support Bot

This module is designed to automate customer support using AI.

Proposed capabilities:

* Answer order status queries using database data
* Provide return policy information
* Escalate refund or complaint issues to human agents
* Log AI conversations for analytics

Architecture Flow:

Customer → WhatsApp API → Backend Webhook → AI Intent Detection → Response Generator → Database Logging

Purpose:
Improve customer support efficiency using AI-driven conversation handling.

---

# Dashboard Features

The platform includes an AI-powered dashboard that displays:

* Total products in the system
* Active proposals
* Plastic saved
* Carbon emissions avoided


# AI Prompt Design

Example prompt used for sustainability insights:

You are an AI sustainability analyst.

Analyze the following business metrics:

Total Products
Active Proposals
Plastic Saved
Carbon Avoided

Return JSON containing:

* aiSummary
* riskAlert
* growthSuggestion

This prompt allows the system to generate business intelligence insights for sustainability progress.

---

# Project Structure

```
rayeva-ai/
│
├ backend
│ ├ controllers
│ ├ models
│ ├ routes
│ ├ services
│ └ server.js
│
├ frontend
│ ├ components
│ ├ pages
│ ├ services
│ └ App.jsx
│
├ README.md
└ .env.example
```

---

# Future Improvements

* Integration with WhatsApp Business API
* Advanced sustainability analytics
* Machine learning based environmental impact prediction
* Real-time dashboard analytics using WebSockets

---

# Conclusion

This project demonstrates how AI can be applied to sustainability-focused business systems. By automating proposal generation, product categorization, and sustainability insights, the platform showcases the potential of AI in building environmentally responsible digital solutions.
