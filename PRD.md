# Product Requirements Document (PRD): Sisso

**Version:** 1.0  
**Status:** Draft  
**Target Audience:** Students (PG/Hostel) & Mess Owners  
**Core Value Prop:** Providing students the freedom to choose their mess daily while giving vendors a predictable demand stream.

---

## 1. Executive Summary

**Sisso** is a specialized tiffin-ordering platform designed to bridge the gap between local mess providers and students living in PGs or hostels. Unlike standard food delivery apps, Sisso focuses on the "subscription" nature of mess meals, offering flexibility in timing, meal customization, and the ability to switch between different mess providers under a single plan.

---

## 2. Problem Statement

- **Monotony:** Students get bored eating from the same mess every day but are often locked into monthly contracts.
- **Rigid Timings:** Traditional messes have strict windows; students with late classes or labs often miss meals they’ve paid for.
- **Lack of Customization:** Students cannot easily opt-out of specific days or add extra items (bulk/add-ons) without manual coordination.
- **Management Overhead:** Mess owners struggle with tracking daily headcounts and managing bulk orders for events.

---

## 3. Goals & Objectives

- **Flexibility:** Allow students to "pause" or "shift" meal timings via the app.
- **Variety:** Provide a marketplace of multiple messes with transparent menus.
- **Scalability:** Enable bulk ordering for student gatherings or PG events.
- **Efficiency:** Reduce food wastage for mess owners by providing real-time demand data.

---

## 4. User Personas

### A. The Student (End User)

- **Profile:** Lives in a PG or Hostel.
- **Needs:** Affordable, healthy, and reliable daily meals.
- **Pain Points:** Values the ability to change their meal location or time based on their unpredictable academic schedule.

### B. The Mess Owner (Partner)

- **Profile:** Runs a local kitchen or commercial mess.
- **Needs:** A way to manage daily subscribers and handle bulk billing.
- **Pain Points:** Wants to reduce manual entry for "absent" students and optimize ingredient procurement.

---

## 5. Functional Requirements

### 5.1 Student Features

- **Unified Marketplace:** Browse multiple nearby messes, view ratings, and check today's specific menu.
- **Flexible Meal Scheduling:** \* _Pause/Resume:_ Skip a meal (e.g., lunch) and get a credit or extended validity.
  - _Time Slots:_ Choose from pre-defined windows (e.g., Early Lunch: 12 PM, Late Lunch: 2:30 PM).
- **Customizable Plans:** Build a weekly or monthly plan by mixing different messes (e.g., Mess A for Lunch, Mess B for Dinner).
- **Bulk Ordering:** Option to order for 5+ people at discounted rates for group study sessions or celebrations.

### 5.2 Mess Owner Features

- **Demand Dashboard:** Real-time view of total plates required for the next meal cycle (Lunch/Dinner).
- **Menu Management:** Update daily specials or mark items as "Sold Out."
- **Order Verification:** QR-based check-in for students to verify they’ve received their meal, preventing double-dipping or fraud.

### 5.3 Core Platform Features

- **Subscription Wallet:** A "Sisso Credits" system where users pay upfront and credits are deducted per meal consumed.
- **Push Notifications:** Reminders to "Confirm or Skip" the next meal 2 hours in advance to lock in the headcount.

---

## 6. Non-Functional Requirements

- **Reliability:** High uptime during peak meal hours (8 AM - 10 AM, 12 PM - 2 PM, 7 PM - 9 PM).
- **Usability:** Extremely simple UX; ordering or skipping a meal should take less than 3 taps.
- **Location-Based:** Users should only see messes within a deliverable or walkable radius (Geo-fencing).

---

## 7. Success Metrics

| Metric               | Goal                                                      |
| :------------------- | :-------------------------------------------------------- |
| **Retention Rate**   | >70% monthly subscription renewals.                       |
| **Flex-Utilization** | % of users utilizing the "Skip" or "Switch Mess" feature. |
| **Vendor Growth**    | Number of active mess partners onboarded per month.       |
| **Waste Reduction**  | % decrease in reported food waste by partner messes.      |

---

## 8. Future Roadmap

- **Nutritional Tracking:** Integrate calorie and protein counts for health-conscious students.
- **AI-Demand Forecasting:** Predict how many students will "Skip" based on university exam schedules or public holidays.
- **Community Feed:** A "Rate the Daily Special" section to keep mess owners competitive on quality and taste.
