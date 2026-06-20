# 🚀 LocalSEO Pro — Product Vision Document

> **An all-in-one Local SEO & Google Business Profile automation platform for Indian SMBs and agencies.**
> 
> **Target Launch**: MVP in 8–12 weeks  
> **Target Market**: Local SEO agencies & small businesses in India  
> **Competitors**: BrightLocal, Local Falcon, Whitespark  
> **Differentiator**: Affordable, India-focused, AI-powered automation

---

## 📌 Table of Contents

1. [Product Overview](#product-overview)
2. [Phase 1 — MVP](#phase-1--mvp)
3. [Phase 2 — Local SEO Intelligence](#phase-2--local-seo-intelligence)
4. [Phase 3 — Citation Management](#phase-3--citation-management)
5. [Phase 4 — AI Local SEO Assistant](#phase-4--ai-local-seo-assistant)
6. [Tech Stack](#tech-stack)
7. [Database Schema](#database-schema)
8. [API Integrations](#api-integrations)
9. [User Roles & Permissions](#user-roles--permissions)
10. [Pricing Strategy](#pricing-strategy)
11. [Go-to-Market Strategy](#go-to-market-strategy)
12. [Roadmap Timeline](#roadmap-timeline)

---

## Product Overview

**LocalSEO Pro** is an affordable, AI-powered platform that helps Indian SMBs and local SEO agencies manage their Google Business Profiles, automate review responses, generate optimized posts, track local rankings, monitor competitors, and maintain citation consistency — all from a single dashboard.

### Vision Statement

> Become the #1 Local SEO platform for Indian businesses by making enterprise-grade local SEO tools accessible and affordable.

### Problem Statement

- Indian SMBs struggle to manage their Google Business Profiles effectively
- Local SEO agencies use multiple expensive tools (BrightLocal ~$39/mo, Local Falcon ~$24/mo, Whitespark ~$33/mo)
- No single platform combines GBP management, AI-powered content, competitor tracking, and local rank tracking
- Most existing tools are US-focused and not optimized for the Indian market
- Manual review management is time-consuming and inconsistent

### Target Users

| Segment | Description | Pain Point |
|---------|-------------|------------|
| **Local SEO Agencies** | Manage 10–100+ client GBP profiles | Need multi-location management, white-label reports |
| **Small Businesses** | Dental clinics, restaurants, salons, etc. | No time/expertise to manage GBP |
| **Multi-Location Brands** | Chains with 5–50 locations | Consistency across locations |
| **Freelance Marketers** | Individual SEO consultants | Need affordable tools with client management |

---

## Phase 1 — MVP

> **Timeline**: Weeks 1–12  
> **Goal**: Launch a functional product with core GBP management + AI features

### 1.1 Google Business Profile Integration

Connect via the **official Google Business Profile APIs** to provide full GBP management.

#### Features

| Feature | Description | API Endpoint |
|---------|-------------|--------------|
| **Multi-Location Management** | Connect and manage multiple GBP listings from one dashboard | `accounts.locations.list` |
| **Business Info Updates** | Edit name, address, phone, website, description | `accounts.locations.patch` |
| **Opening Hours** | Update regular hours, special hours, holiday hours | `accounts.locations.patch` |
| **Services Management** | Add, edit, delete services with descriptions | `accounts.locations.patch` |
| **Photo Upload** | Upload cover, profile, interior, exterior, product photos | `accounts.locations.media.create` |
| **Product Management** | Add products with name, price, description, photo | `accounts.locations.products` |
| **Post Publishing** | Publish offers, events, updates with images & CTAs | `accounts.locations.localPosts.create` |
| **Q&A Management** | View and respond to customer questions | `accounts.locations.questions` |

#### Post Types Supported

- **What's New** — General updates
- **Offers** — Promotions with coupon codes, terms, dates
- **Events** — With title, date range, description
- **Products** — Highlight specific products

#### User Flow

```
Connect Google Account → Select Business(es) → Dashboard Loads
    ↓
Edit Info | Upload Photos | Create Posts | Manage Products
    ↓
Changes pushed to Google via API
```

---

### 1.2 AI Review Management

AI-powered review response system that saves hours of manual work.

#### Features

| Feature | Description |
|---------|-------------|
| **Fetch All Reviews** | Pull all reviews from GBP with rating, text, date, reviewer |
| **AI-Generated Responses** | Generate contextual, professional replies using AI |
| **Auto-Reply Suggestions** | Suggest replies that the user can approve with one click |
| **Negative Review Alerts** | Instant email/SMS alert for 1-2 star reviews |
| **Sentiment Analysis** | Classify reviews as Positive, Neutral, Negative |
| **Response Templates** | Pre-built templates for common scenarios |
| **Bulk Reply** | Respond to multiple reviews at once |
| **Reply Tone Settings** | Professional, Friendly, Casual, Formal |

#### AI Response Example

```
┌──────────────────────────────────────────────┐
│ ⭐⭐⭐⭐⭐  Customer: Rahul S.                │
│ "Great service at the dental clinic.          │
│  Dr. Sharma was very gentle and professional."│
│                                               │
│ 🤖 AI Suggested Reply:                       │
│ "Thank you, Rahul! We're delighted to hear   │
│  you had a positive experience with Dr.       │
│  Sharma. Your kind words motivate our team.   │
│  We look forward to serving you again!"       │
│                                               │
│ [✅ Approve & Send]  [✏️ Edit]  [❌ Dismiss]  │
└──────────────────────────────────────────────┘
```

```
┌──────────────────────────────────────────────┐
│ ⭐  Customer: Priya M.                       │
│ "Waited 45 minutes. Very unprofessional."     │
│                                               │
│ 🚨 NEGATIVE REVIEW ALERT SENT                │
│                                               │
│ 🤖 AI Suggested Reply:                       │
│ "Dear Priya, we sincerely apologize for the  │
│  long wait. This is not the experience we     │
│  aim to provide. We've noted your feedback    │
│  and are improving our scheduling. Please     │
│  reach out to us at [phone] so we can make    │
│  it right."                                   │
│                                               │
│ [✅ Approve & Send]  [✏️ Edit]  [❌ Dismiss]  │
└──────────────────────────────────────────────┘
```

#### Supported AI Providers

| Provider | Model | Use Case |
|----------|-------|----------|
| **OpenAI** | GPT-4o | Primary response generation |
| **Google Gemini** | Gemini 2.0 | Alternative / cost-effective |
| **Anthropic Claude** | Claude 3.5 | High-quality nuanced responses |

---

### 1.3 GMB Post Generator

AI-powered post creation engine optimized for local SEO.

#### Input → Output Flow

```
User Input:                          AI Output:
┌─────────────────────┐              ┌─────────────────────────────────┐
│ Business: Dental    │              │ 📝 Post Content:               │
│   Clinic            │              │ "Transform your smile this     │
│ Location: Gurgaon   │              │  monsoon! 🦷 Get 20% off on   │
│ Type: Offer         │              │  teeth whitening at SmileCare  │
│ Occasion: Monsoon   │              │  Dental, Gurgaon. Book now!"  │
│   Sale              │              │                                │
│                     │  ────────►   │ 🔗 CTA: Book Now              │
│                     │              │ #️⃣ Hashtags: #DentistGurgaon  │
│                     │              │  #TeethWhitening #MonsoonOffer │
│                     │              │ 🖼️ Image: AI-suggested dental │
│                     │              │  clinic promotion image        │
└─────────────────────┘              └─────────────────────────────────┘
```

#### Post Generation Features

| Feature | Description |
|---------|-------------|
| **Offer Posts** | Promotions with discount %, coupon code, validity dates |
| **Event Posts** | Workshops, camps, seminars with date/time |
| **What's New** | General updates, announcements, tips |
| **Seasonal Campaigns** | Festival, monsoon, summer, New Year themes |
| **Content Calendar** | Schedule posts for the month with AI suggestions |
| **Image Suggestions** | AI recommends image type, provides stock image options |
| **Multi-Language** | Generate posts in Hindi, English, or bilingual |
| **Bulk Generation** | Generate a month's worth of posts in one click |

#### Content Calendar Example

| Week | Monday | Wednesday | Friday |
|------|--------|-----------|--------|
| W1 | 🆕 Health Tip | 🎁 Monsoon Offer | 📸 Clinic Photo |
| W2 | ⭐ Patient Testimonial | 🆕 Service Highlight | 🎁 Weekend Special |
| W3 | 📅 Event Announcement | 🆕 Behind the Scenes | 🎁 Referral Offer |
| W4 | ⭐ Doctor Spotlight | 🆕 FAQ Post | 📊 Monthly Recap |

---

### 1.4 Product & Service Management

Bulk management tools for products and services listed on GBP.

#### Features

| Feature | Description |
|---------|-------------|
| **Bulk Upload** | CSV/Excel upload for products & services |
| **Category Management** | Organize products/services by category |
| **Pricing Management** | Set and update pricing with currency support (₹) |
| **Photo Attachment** | Attach photos to each product/service |
| **Automated Updates** | Schedule periodic price/availability updates |
| **Multi-Location Sync** | Push same products across multiple locations |
| **Templates** | Industry-specific product/service templates |

#### Bulk Upload Format (CSV)

```csv
name,category,price,description,photo_url
"Teeth Whitening","Cosmetic Dentistry","₹5,000","Professional teeth whitening","/photos/whitening.jpg"
"Root Canal","Endodontics","₹8,000","Single-sitting root canal treatment","/photos/rootcanal.jpg"
"Dental Implants","Implantology","₹25,000","Titanium dental implant","/photos/implant.jpg"
```

---

## Phase 2 — Local SEO Intelligence

> **Timeline**: Weeks 12–20  
> **Goal**: Add competitive intelligence and ranking data that agencies will pay premium for

### 2.1 Competitor Analysis

Track and compare any competitor's GBP performance.

#### Tracked Metrics

| Metric | What We Track | Frequency |
|--------|---------------|-----------|
| **Reviews** | Total count, new reviews/month, avg rating | Daily |
| **Photos** | Total photos, new photos/month | Weekly |
| **Posts** | Total posts, posting frequency, post types | Daily |
| **Categories** | Primary & secondary categories | Weekly |
| **Services** | All listed services | Weekly |
| **Attributes** | Business attributes (wheelchair, WiFi, etc.) | Weekly |
| **Response Rate** | % of reviews responded to | Weekly |
| **Response Time** | Average time to respond to reviews | Weekly |

#### Competitor Comparison Dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│                    COMPETITOR ANALYSIS                          │
│                    SmileCare Dental vs Competitors              │
├─────────────────┬──────────┬──────────┬──────────┬─────────────┤
│ Metric          │ You      │ Comp. A  │ Comp. B  │ Gap         │
├─────────────────┼──────────┼──────────┼──────────┼─────────────┤
│ Total Reviews   │ 82       │ 410      │ 255      │ 🔴 -328    │
│ Avg Rating      │ 4.6      │ 4.8      │ 4.5      │ 🟡 -0.2    │
│ Photos          │ 25       │ 160      │ 95       │ 🔴 -135    │
│ Posts/Month     │ 2        │ 18       │ 12       │ 🔴 -16     │
│ Services Listed │ 8        │ 22       │ 15       │ 🔴 -14     │
│ Response Rate   │ 45%      │ 92%      │ 78%      │ 🔴 -47%    │
│ Response Time   │ 3 days   │ 4 hours  │ 1 day    │ 🔴 Slow    │
├─────────────────┴──────────┴──────────┴──────────┴─────────────┤
│                                                                 │
│ 🤖 AI RECOMMENDATION:                                         │
│ To compete with Competitor A, you need to:                     │
│ ✅ Publish 8+ posts/month (currently 2)                        │
│ ✅ Gain 30+ reviews/month (currently ~5)                       │
│ ✅ Upload 15+ photos this month                                │
│ ✅ Add 14 more services to your listing                        │
│ ✅ Respond to reviews within 24 hours                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### 2.2 Local Rank Tracking

Track keyword rankings in Google Maps / Local Pack.

#### Features

| Feature | Description |
|---------|-------------|
| **Keyword Tracking** | Track unlimited keywords per location |
| **Daily Updates** | Rankings checked and stored daily |
| **Rank History** | Historical ranking charts and trends |
| **Local Pack Tracking** | Track position in Google's 3-pack |
| **Maps Ranking** | Track position in Google Maps results |
| **Competitor Rankings** | Track competitor positions for same keywords |
| **Alerts** | Notify on significant rank changes (±3 positions) |
| **Reports** | Weekly/monthly ranking reports (PDF/email) |

#### Example Keywords for a Dental Clinic in Gurgaon

| Keyword | Current Rank | Previous Rank | Change | Pack Position |
|---------|-------------|---------------|--------|---------------|
| Dentist Gurgaon | #3 | #5 | ⬆️ +2 | In 3-Pack ✅ |
| Dental Clinic Sector 56 | #1 | #1 | ➡️ 0 | In 3-Pack ✅ |
| Root Canal Gurgaon | #7 | #4 | ⬇️ -3 | Not in Pack ❌ |
| Teeth Whitening Gurgaon | #12 | #15 | ⬆️ +3 | Not in Pack ❌ |
| Best Dentist Near Me | #5 | #6 | ⬆️ +1 | Not in Pack ❌ |

---

### 2.3 Geo Grid Ranking (Heat Maps)

**This is the premium feature** — agencies charge ₹5,000–₹15,000/month for this alone.

#### How It Works

1. User selects a **keyword** (e.g., "Dentist")
2. User selects a **location center** (e.g., the business address)
3. System creates a **grid of GPS coordinates** around the location
4. Checks Google Maps ranking at **each grid point**
5. Generates a **color-coded heat map**

#### Grid Example

```
Keyword: "Dentist"
Center: SmileCare Dental, Sector 56, Gurgaon
Grid: 7×7 (49 check points), 1km spacing

    ┌───┬───┬───┬───┬───┬───┬───┐
    │ 8 │ 6 │ 5 │ 3 │ 4 │ 7 │ 9 │  ← Sector 14
    ├───┼───┼───┼───┼───┼───┼───┤
    │ 7 │ 5 │ 3 │ 2 │ 3 │ 5 │ 8 │  ← Sector 29
    ├───┼───┼───┼───┼───┼───┼───┤
    │ 5 │ 3 │ 2 │ 1 │ 2 │ 4 │ 6 │  ← DLF Phase 1
    ├───┼───┼───┼───┼───┼───┼───┤
    │ 4 │ 2 │ 1 │ ⭐│ 1 │ 3 │ 5 │  ← DLF Phase 2 (Center)
    ├───┼───┼───┼───┼───┼───┼───┤
    │ 5 │ 3 │ 2 │ 1 │ 2 │ 4 │ 7 │  ← Golf Course Road
    ├───┼───┼───┼───┼───┼───┼───┤
    │ 7 │ 5 │ 4 │ 3 │ 4 │ 6 │ 9 │  ← Sohna Road
    ├───┼───┼───┼───┼───┼───┼───┤
    │ 9 │ 8 │ 6 │ 5 │ 6 │ 8 │10+│  ← South City
    └───┴───┴───┴───┴───┴───┴───┘

    Legend: 🟢 1-3  🟡 4-6  🟠 7-9  🔴 10+
    
    ⭐ = Business Location
    Numbers = Google Maps ranking at that point
```

#### Geo Grid Features

| Feature | Description |
|---------|-------------|
| **Grid Sizes** | 3×3, 5×5, 7×7, 9×9, 11×11, 13×13 |
| **Spacing** | 0.5km, 1km, 2km, 5km |
| **Scan Frequency** | Daily, Weekly, Bi-weekly, Monthly |
| **Historical Comparison** | Compare grids over time to show improvement |
| **Export** | PDF, PNG, CSV export |
| **White-Label** | Branded reports for agencies |
| **Multi-Keyword** | Run grids for multiple keywords |

---

## Phase 3 — Citation Management

> **Timeline**: Weeks 20–28  
> **Goal**: Ensure NAP (Name, Address, Phone) consistency across the web

### 3.1 Citation Tracking & Management

#### Supported Directories (India-Focused)

| Directory | Priority | API Available |
|-----------|----------|---------------|
| **Justdial** | 🔴 High | No (scraping) |
| **Sulekha** | 🔴 High | No (scraping) |
| **IndiaMART** | 🔴 High | Partial |
| **Practo** (Healthcare) | 🔴 High | No |
| **Zomato** (F&B) | 🔴 High | No |
| **Google Maps** | 🔴 High | Yes |
| **Bing Places** | 🟡 Medium | Yes |
| **Yelp** | 🟡 Medium | Yes |
| **Facebook** | 🟡 Medium | Yes |
| **Apple Maps** | 🟡 Medium | Yes |
| **Yellow Pages India** | 🟢 Low | No |
| **TradeIndia** | 🟢 Low | No |

#### Citation Features

| Feature | Description |
|---------|-------------|
| **NAP Audit** | Scan all directories for inconsistencies |
| **Consistency Score** | 0–100% score based on NAP accuracy |
| **One-Click Fix** | Push corrected info to supported directories |
| **New Submissions** | Submit to directories where not listed |
| **Duplicate Detection** | Find and flag duplicate listings |
| **Monitoring** | Ongoing monitoring for unauthorized changes |
| **Reports** | Citation audit reports for clients |

#### Consistency Dashboard

```
┌─────────────────────────────────────────────────────────┐
│              CITATION CONSISTENCY REPORT                 │
│              SmileCare Dental, Gurgaon                  │
│              Score: 72/100 🟡                           │
├──────────────────┬──────────┬──────────┬────────────────┤
│ Directory        │ Name ✓/✗ │ Address  │ Phone          │
├──────────────────┼──────────┼──────────┼────────────────┤
│ Google Maps      │ ✅       │ ✅       │ ✅             │
│ Justdial         │ ✅       │ ❌ Old   │ ✅             │
│ Sulekha          │ ❌ Typo  │ ❌ Old   │ ✅             │
│ Practo           │ ✅       │ ✅       │ ❌ Old number  │
│ Bing Places      │ ✅       │ ✅       │ ✅             │
│ Facebook         │ ✅       │ ✅       │ ✅             │
│ Yelp             │ ⬜ Not   │ ⬜ Not   │ ⬜ Not listed  │
│                  │  listed  │  listed  │                │
├──────────────────┴──────────┴──────────┴────────────────┤
│ 🔧 Actions:                                            │
│ [Fix 3 Inconsistencies] [Submit to 1 New Directory]    │
└─────────────────────────────────────────────────────────┘
```

---

## Phase 4 — AI Local SEO Assistant

> **Timeline**: Weeks 28–36  
> **Goal**: Build an intelligent AI assistant that becomes the user's local SEO strategist

### 4.1 AI Assistant Capabilities

The AI assistant analyzes ALL data from previous phases and provides actionable recommendations.

#### What It Can Answer

| Question Category | Example Questions |
|-------------------|-------------------|
| **Rankings** | "Why am I not ranking for 'Dentist Gurgaon'?" |
| **Reviews** | "Which competitors gained the most reviews this month?" |
| **Content** | "What posts should I publish this week?" |
| **Competitors** | "What is my biggest competitor doing differently?" |
| **Strategy** | "What should I improve this week to boost rankings?" |
| **Keywords** | "Which new keywords should I target?" |
| **Citations** | "Where should I list my business next?" |
| **GBP Health** | "How complete is my Google Business Profile?" |

#### AI Analysis Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA SOURCES                              │
│                                                              │
│  📊 Reviews    📈 Rankings    🏢 Competitors                │
│  📝 Posts      📍 Citations   🔍 GBP Completeness          │
│                                                              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI ANALYSIS ENGINE                         │
│                                                              │
│  1. Data Aggregation & Normalization                        │
│  2. Trend Analysis & Pattern Recognition                    │
│  3. Competitor Benchmarking                                  │
│  4. Gap Identification                                       │
│  5. Opportunity Scoring                                      │
│  6. Action Item Generation                                   │
│                                                              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    ACTIONABLE OUTPUT                          │
│                                                              │
│  📋 Weekly Task List (prioritized)                          │
│  📊 Performance Scorecard                                    │
│  💡 Strategy Recommendations                                │
│  ⚠️ Alerts & Warnings                                      │
│  📅 Content Calendar Suggestions                            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

#### Weekly AI Report Example

```
┌─────────────────────────────────────────────────────────────┐
│          🤖 WEEKLY LOCAL SEO REPORT                         │
│          SmileCare Dental — Week of June 16, 2026           │
│                                                              │
│  📊 PERFORMANCE SUMMARY                                     │
│  ├── Overall Score: 68/100 (↑3 from last week)             │
│  ├── Reviews: 85 total (+3 this week)                       │
│  ├── Avg Rating: 4.6 (stable)                               │
│  └── Keywords in Top 3: 4 of 12 (↑1)                       │
│                                                              │
│  🎯 THIS WEEK'S PRIORITY TASKS                              │
│  1. 🔴 Respond to 2 unanswered negative reviews            │
│  2. 🟡 Publish 3 GBP posts (offer + update + photo)        │
│  3. 🟡 Fix NAP inconsistency on Sulekha                    │
│  4. 🟢 Upload 5 new photos (interior shots needed)         │
│  5. 🟢 Add 3 missing services to your profile              │
│                                                              │
│  📈 WINS THIS WEEK                                          │
│  ✅ "Dental Clinic Sector 56" moved from #3 → #1           │
│  ✅ 3 new 5-star reviews received                           │
│  ✅ Response rate improved to 78%                            │
│                                                              │
│  ⚠️ COMPETITOR ALERT                                       │
│  Competitor "DentaPro" gained 12 reviews this week          │
│  and published 5 new posts. They are closing the gap.       │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

### Frontend

| Technology | Purpose | Reason |
|------------|---------|--------|
| **React 18+** | UI Framework | Component-based, huge ecosystem |
| **Next.js 14+** | Meta-framework | SSR, API routes, file-based routing |
| **Tailwind CSS** | Styling | Rapid development, utility-first |
| **Shadcn/ui** | Component Library | Beautiful, accessible, customizable |
| **Recharts / Chart.js** | Data Visualization | Rankings, analytics charts |
| **Leaflet / Mapbox** | Maps | Geo grid heat maps |
| **React Query** | Data Fetching | Caching, real-time updates |

### Backend

| Technology | Purpose | Reason |
|------------|---------|--------|
| **Node.js** | Runtime | JavaScript ecosystem consistency |
| **NestJS** | Framework | Enterprise-grade, modular, TypeScript |
| **Bull / BullMQ** | Job Queue | Background tasks (rank checks, scraping) |
| **Redis** | Caching & Queues | Session management, rate limiting |
| **Passport.js** | Authentication | OAuth2 for Google account linking |

#### Alternative Backend (Python)

| Technology | Purpose | Reason |
|------------|---------|--------|
| **Python 3.11+** | Runtime | AI/ML ecosystem |
| **FastAPI** | Framework | High performance, async, auto-docs |
| **Celery** | Task Queue | Background job processing |
| **Redis** | Caching & Queues | Same as above |

### Database

| Technology | Purpose | Reason |
|------------|---------|--------|
| **PostgreSQL 16** | Primary Database | Relational data, JSONB support |
| **ClickHouse** | Analytics DB | High-speed analytics, time-series ranking data |
| **Redis** | Cache Layer | API response caching, sessions |

### AI / ML

| Technology | Purpose | Reason |
|------------|---------|--------|
| **OpenAI GPT-4o** | Primary AI | Review responses, post generation |
| **Google Gemini 2.0** | Secondary AI | Cost-effective alternative |
| **Anthropic Claude** | Tertiary AI | Nuanced, safety-focused responses |
| **LangChain** | AI Orchestration | Prompt management, chaining |

### DevOps / Hosting

| Stage | Technology | Reason |
|-------|-----------|--------|
| **MVP** | VPS (DigitalOcean / Hetzner) | Low cost, quick setup |
| **Growth** | AWS / GCP | Scalability, managed services |
| **CI/CD** | GitHub Actions | Automated deployments |
| **Monitoring** | Sentry + Grafana | Error tracking + metrics |
| **CDN** | Cloudflare | Performance, DDoS protection |

---

## Database Schema

### Entity Relationship Overview

```
┌──────────┐     ┌──────────────┐     ┌──────────┐
│  Users   │────►│  Businesses  │────►│  Reviews  │
│          │     │  (Locations) │     │          │
└──────────┘     └──────┬───────┘     └──────────┘
                        │
            ┌───────────┼───────────┐
            ▼           ▼           ▼
      ┌──────────┐ ┌──────────┐ ┌──────────────┐
      │  Posts    │ │ Products │ │ Competitors  │
      │          │ │ Services │ │              │
      └──────────┘ └──────────┘ └──────┬───────┘
                                       │
                        ┌──────────────┼──────────────┐
                        ▼              ▼              ▼
                  ┌──────────┐  ┌──────────┐  ┌──────────┐
                  │ Rankings │  │ Citations│  │ AI Tasks │
                  │          │  │          │  │          │
                  └──────────┘  └──────────┘  └──────────┘
```

### Table Definitions

#### `users`
```sql
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255) UNIQUE NOT NULL,
    password_hash   VARCHAR(255),
    full_name       VARCHAR(255) NOT NULL,
    company_name    VARCHAR(255),
    phone           VARCHAR(20),
    plan            VARCHAR(50) DEFAULT 'free',       -- free, starter, pro, agency
    plan_expires_at TIMESTAMP,
    is_agency       BOOLEAN DEFAULT false,
    google_oauth    JSONB,                             -- OAuth tokens for GBP API
    settings        JSONB DEFAULT '{}',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
```

#### `businesses`
```sql
CREATE TABLE businesses (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    gbp_account_id  VARCHAR(255),                      -- Google account ID
    gbp_location_id VARCHAR(255),                      -- Google location ID
    name            VARCHAR(255) NOT NULL,
    category        VARCHAR(255),
    address         JSONB,                              -- {street, city, state, pin, country}
    phone           VARCHAR(20),
    website         VARCHAR(500),
    description     TEXT,
    opening_hours   JSONB,                              -- Structured hours data
    attributes      JSONB,                              -- Business attributes
    services        JSONB,                              -- Array of services
    photos_count    INTEGER DEFAULT 0,
    reviews_count   INTEGER DEFAULT 0,
    avg_rating      DECIMAL(2,1) DEFAULT 0.0,
    gbp_url         VARCHAR(500),
    last_synced_at  TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
```

#### `reviews`
```sql
CREATE TABLE reviews (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id     UUID REFERENCES businesses(id) ON DELETE CASCADE,
    gbp_review_id   VARCHAR(255) UNIQUE,
    reviewer_name   VARCHAR(255),
    reviewer_photo  VARCHAR(500),
    rating          INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text     TEXT,
    review_date     TIMESTAMP,
    reply_text      TEXT,
    reply_date      TIMESTAMP,
    reply_status    VARCHAR(50) DEFAULT 'pending',     -- pending, ai_suggested, replied, skipped
    ai_suggestion   TEXT,
    sentiment       VARCHAR(20),                        -- positive, neutral, negative
    sentiment_score DECIMAL(3,2),                       -- 0.00 to 1.00
    is_flagged      BOOLEAN DEFAULT false,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
```

#### `posts`
```sql
CREATE TABLE posts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id     UUID REFERENCES businesses(id) ON DELETE CASCADE,
    gbp_post_id     VARCHAR(255),
    type            VARCHAR(50) NOT NULL,               -- offer, event, update, product
    title           VARCHAR(255),
    content         TEXT NOT NULL,
    cta_type        VARCHAR(50),                        -- book, call, learn_more, order, shop, sign_up
    cta_url         VARCHAR(500),
    image_url       VARCHAR(500),
    offer_details   JSONB,                              -- {coupon_code, terms, start_date, end_date}
    event_details   JSONB,                              -- {start_date, end_date, start_time, end_time}
    hashtags        TEXT[],
    status          VARCHAR(50) DEFAULT 'draft',        -- draft, scheduled, published, failed
    scheduled_at    TIMESTAMP,
    published_at    TIMESTAMP,
    ai_generated    BOOLEAN DEFAULT false,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
```

#### `competitors`
```sql
CREATE TABLE competitors (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id     UUID REFERENCES businesses(id) ON DELETE CASCADE,
    name            VARCHAR(255) NOT NULL,
    gbp_place_id    VARCHAR(255),
    category        VARCHAR(255),
    address         JSONB,
    phone           VARCHAR(20),
    website         VARCHAR(500),
    reviews_count   INTEGER DEFAULT 0,
    avg_rating      DECIMAL(2,1) DEFAULT 0.0,
    photos_count    INTEGER DEFAULT 0,
    posts_count     INTEGER DEFAULT 0,
    services        JSONB,
    last_tracked_at TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
```

#### `rankings`
```sql
CREATE TABLE rankings (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id     UUID REFERENCES businesses(id) ON DELETE CASCADE,
    keyword         VARCHAR(255) NOT NULL,
    position        INTEGER,                            -- Ranking position (1-20+)
    pack_position   INTEGER,                            -- Position in local 3-pack (1-3 or null)
    search_type     VARCHAR(50) DEFAULT 'maps',         -- maps, local_pack, organic
    location        VARCHAR(255),                        -- Search location context
    tracked_at      TIMESTAMP DEFAULT NOW(),
    
    -- For geo grid data
    grid_lat        DECIMAL(10,7),
    grid_lng        DECIMAL(10,7),
    grid_session_id UUID                                -- Groups a single grid scan
);

-- Partitioned by date for performance
-- Index on (business_id, keyword, tracked_at)
```

#### `citations`
```sql
CREATE TABLE citations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id     UUID REFERENCES businesses(id) ON DELETE CASCADE,
    directory_name  VARCHAR(255) NOT NULL,
    directory_url   VARCHAR(500),
    listing_url     VARCHAR(500),
    listed_name     VARCHAR(255),
    listed_address  TEXT,
    listed_phone    VARCHAR(20),
    name_match      BOOLEAN DEFAULT false,
    address_match   BOOLEAN DEFAULT false,
    phone_match     BOOLEAN DEFAULT false,
    status          VARCHAR(50) DEFAULT 'found',        -- found, verified, inconsistent, not_listed, submitted
    last_checked_at TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
```

#### `ai_tasks`
```sql
CREATE TABLE ai_tasks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id     UUID REFERENCES businesses(id) ON DELETE CASCADE,
    task_type       VARCHAR(100) NOT NULL,              -- review_reply, post_generation, analysis, recommendation
    priority        VARCHAR(20) DEFAULT 'medium',       -- low, medium, high, critical
    title           VARCHAR(255) NOT NULL,
    description     TEXT,
    ai_provider     VARCHAR(50),                        -- openai, gemini, claude
    ai_input        JSONB,
    ai_output       JSONB,
    status          VARCHAR(50) DEFAULT 'pending',      -- pending, processing, completed, failed
    completed_at    TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW()
);
```

#### `activity_log`
```sql
CREATE TABLE activity_log (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id),
    business_id     UUID REFERENCES businesses(id),
    action          VARCHAR(100) NOT NULL,              -- review_replied, post_published, photo_uploaded, etc.
    details         JSONB,
    created_at      TIMESTAMP DEFAULT NOW()
);
```

---

## API Integrations

### Google Business Profile API

| API | Endpoint | Purpose |
|-----|----------|---------|
| **My Business Account Management** | `mybusinessaccountmanagement.googleapis.com` | Account & location access |
| **My Business Business Information** | `mybusinessbusinessinformation.googleapis.com` | Business details CRUD |
| **My Business Verifications** | `mybusinessverifications.googleapis.com` | Verification status |
| **My Business Lodging** | `mybusinesslodging.googleapis.com` | Hotel-specific data |
| **My Business Q&A** | `mybusinessqanda.googleapis.com` | Questions & answers |
| **My Business Notifications** | `mybusinessnotifications.googleapis.com` | Push notifications |

> ⚠️ **Note**: The Google Business Profile API requires approval. Apply at:  
> https://developers.google.com/my-business/content/prereqs

### Third-Party APIs

| API | Purpose | Pricing |
|-----|---------|---------|
| **Google Places API** | Competitor data, place details | $17 per 1,000 calls |
| **Google Maps Geocoding** | Address to lat/lng conversion | $5 per 1,000 calls |
| **SerpAPI / ValueSERP** | SERP data for rank tracking | $50-250/mo |
| **DataForSEO** | Local rank tracking, competitor data | $0.0006 per task |
| **OpenAI API** | AI review replies, post generation | ~$0.01 per request |
| **Twilio / MSG91** | SMS notifications | ₹0.15-0.30 per SMS |
| **SendGrid / Resend** | Email notifications & reports | Free tier available |

---

## User Roles & Permissions

| Role | Permissions |
|------|------------|
| **Super Admin** | Full platform access, user management, billing |
| **Agency Owner** | Manage all client businesses, team members |
| **Agency Team Member** | Manage assigned businesses only |
| **Business Owner** | Manage own business(es) only |
| **Viewer** | Read-only access to reports and dashboards |

### Agency Features

| Feature | Description |
|---------|-------------|
| **White-Label** | Custom branding on reports and dashboard |
| **Client Management** | Add/remove client businesses |
| **Team Management** | Assign team members to specific clients |
| **Bulk Operations** | Manage multiple clients at once |
| **Client Reporting** | Automated weekly/monthly reports per client |
| **Billing** | Per-client or per-location pricing |

---

## Pricing Strategy

### Pricing Tiers (Indian Market)

| Plan | Monthly Price | Annual Price | Locations | Features |
|------|--------------|-------------|-----------|----------|
| **Free** | ₹0 | ₹0 | 1 | Basic GBP management, 5 AI replies/mo |
| **Starter** | ₹999 | ₹9,999 | 3 | Full GBP management, 50 AI replies/mo, basic analytics |
| **Pro** | ₹2,499 | ₹24,999 | 10 | Everything + competitor tracking, rank tracking, geo grid |
| **Agency** | ₹4,999 | ₹49,999 | 50 | Everything + white-label, team management, API access |
| **Enterprise** | Custom | Custom | Unlimited | Custom features, dedicated support, SLA |

### Add-Ons

| Add-On | Price |
|--------|-------|
| Extra locations (per location) | ₹299/mo |
| Extra geo grid scans (per 100) | ₹499/mo |
| Extra AI credits (per 500) | ₹999/mo |
| White-label reports | ₹999/mo |
| Priority support | ₹1,499/mo |

---

## Go-to-Market Strategy

### Phase 1: Pre-Launch (Weeks 8–12)

| Activity | Details |
|----------|---------|
| **Landing Page** | Build a waitlist landing page with early bird pricing |
| **Content Marketing** | Blog posts about Local SEO for Indian businesses |
| **Social Media** | LinkedIn + Twitter presence targeting SEO professionals |
| **Community** | Join/create WhatsApp groups for Indian SEO agencies |
| **Beta Program** | Invite 20–50 agencies for free beta access |

### Phase 2: Launch (Week 12)

| Activity | Details |
|----------|---------|
| **Product Hunt** | Launch on Product Hunt |
| **AppSumo** | Consider lifetime deal for initial traction |
| **Webinars** | Free webinars on "Local SEO for Indian Businesses" |
| **YouTube** | Tutorial videos demonstrating the product |
| **Partnerships** | Partner with digital marketing courses/institutes |

### Phase 3: Growth (Months 4–12)

| Activity | Details |
|----------|---------|
| **Referral Program** | 20% commission for referrals |
| **Agency Partnerships** | Special pricing for agencies |
| **SEO Events** | Sponsor/speak at Indian SEO conferences |
| **Case Studies** | Publish success stories from beta users |
| **Integration Partners** | Integrate with popular Indian CRM/marketing tools |

---

## Roadmap Timeline

```
Month 1-2        Month 3         Month 4-5        Month 6-7        Month 8-9
─────────────────────────────────────────────────────────────────────────────
│ PHASE 1 MVP   │               │ PHASE 2         │ PHASE 3         │ PHASE 4
│                │               │ Local SEO       │ Citation        │ AI Assistant
│ ✅ Auth &     │ ✅ Launch     │ Intelligence    │ Management      │
│   Onboarding  │   MVP         │                 │                 │ ✅ AI Chat
│ ✅ GBP        │               │ ✅ Competitor   │ ✅ Directory    │   Interface
│   Integration │               │   Analysis      │   Scanning      │ ✅ Weekly
│ ✅ Review     │               │ ✅ Rank         │ ✅ NAP Audit    │   Reports
│   Management  │               │   Tracking      │ ✅ Citation     │ ✅ Action
│ ✅ AI Review  │               │ ✅ Geo Grid     │   Push          │   Items
│   Replies     │               │   Heat Maps     │ ✅ Monitoring   │ ✅ Strategy
│ ✅ Post       │               │ ✅ Analytics    │                 │   Engine
│   Generator   │               │   Dashboard     │                 │
│ ✅ Product    │               │                 │                 │
│   Management  │               │                 │                 │
─────────────────────────────────────────────────────────────────────────────
```

---

## Key Success Metrics

| Metric | Target (Month 3) | Target (Month 6) | Target (Month 12) |
|--------|------------------|-------------------|--------------------|
| **Registered Users** | 100 | 500 | 2,000 |
| **Paying Customers** | 20 | 100 | 500 |
| **MRR** | ₹30,000 | ₹2,00,000 | ₹10,00,000 |
| **Locations Managed** | 50 | 500 | 5,000 |
| **Churn Rate** | <10% | <8% | <5% |
| **NPS Score** | 30+ | 40+ | 50+ |

---

## Answering: "Is there a platform that automates ALL activities to improve ranking?"

**No single platform today automates everything end-to-end.** Here's the current landscape:

| Platform | GBP Mgmt | AI Replies | Post Gen | Rank Track | Geo Grid | Citations | AI Strategy | Price |
|----------|----------|------------|----------|------------|----------|-----------|-------------|-------|
| **BrightLocal** | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ❌ | $39+/mo |
| **Local Falcon** | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | $24+/mo |
| **Whitespark** | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | $33+/mo |
| **Yext** | Partial | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | $199+/mo |
| **Semrush Local** | Partial | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | $40+/mo |
| **Birdeye** | ✅ | Partial | ❌ | ❌ | ❌ | ❌ | ❌ | $299+/mo |
| **LocalSEO Pro (Ours)** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ₹999+/mo |

**This is exactly the gap we fill** — an all-in-one, AI-powered, affordable platform that automates the entire local SEO workflow.

---

> **Document Version**: 1.0  
> **Last Updated**: June 15, 2026  
> **Author**: LocalSEO Pro Team  
> **Status**: Vision Document — Ready for Review
