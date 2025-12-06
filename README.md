# Rabet

**The Trusted Business-Services Marketplace for Egypt**

Rabet is a SaaS-enabled marketplace platform designed to connect people and businesses in Egypt with trusted agencies and freelancers. Users can post service requests for free, while agencies pay a small fee to unlock and contact qualified leads. The platform aims to solve Egypt's fragmented service-provider landscape by offering a transparent, localized, and efficient connection layer between clients and agencies.

## 🎯 Core Purpose

- Create a reliable digital space where users find professional services easily
- Provide agencies with high-quality, verified leads at a low acquisition cost
- Operate on a freemium + pay-per-lead business model

## 👥 Primary Users

### Clients / Service Seekers

Entrepreneurs, businesses, and individuals who want to quickly post requests, compare offers, and communicate with agencies.

### Agencies / Freelancers

Marketing firms, dev studios, designers, and consultants who want affordable access to relevant leads.

## ✨ Key Features

### Client Side

- **Guided request creation** - Easy-to-use forms for posting service requests
- **Dashboard** - Manage all requests in one place
- **Messaging** - Direct communication with agencies (after unlock)
- **Reviews & ratings** - Rate and review service providers
- **Notifications** - Email and push notifications for updates

### Agency Side

- **Browse/filter requests** - Discover anonymized service requests
- **Pay-to-unlock leads** - Affordable lead acquisition
- **Agency profile** - Showcase portfolio and verification badges
- **Analytics** - Track viewed and unlocked leads performance

### Admin Panel

- **User & agency management** - Comprehensive user administration
- **Lead moderation** - Manual quality control and verification
- **Payment/billing management** - Paymob integration (Stripe later)
- **Analytics** - Platform activity and revenue insights

## 💰 Business Model

- **Free** for users to post unlimited requests
- **Pay-per-lead** model for agencies (small fees per unlock)
- **Optional subscriptions** - Free unlocks, priority listings
- **Future add-ons** - Featured ads, CRM API, post-deal commissions

## 🛠️ Technology Stack

This is a Turborepo monorepo with the following structure:

### Apps and Packages

- `api` - Node.js backend API (Express/NestJS)
- `web` - Next.js frontend application
- `@repo/shared` - Shared types, schemas, and constants
- `@repo/eslint-config` - ESLint configurations
- `@repo/typescript-config` - TypeScript configurations

### Tech Stack

- **Frontend**: Next.js + Tailwind CSS
- **Backend**: Node.js (Express/NestJS) + MongoDB or PostgreSQL
- **Storage**: AWS S3 / DigitalOcean Spaces
- **Payments**: Paymob (Egypt), Stripe (international expansion)
- **Authentication**: JWT + optional OAuth
- **Deployment**: Docker + CI/CD
- **Localization**: Arabic + English

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

## 🗺️ Roadmap

### Phase 1: MVP

- Core posting system (post → browse → unlock)
- Admin panel with moderation
- Paymob payment integration

### Phase 2: Enhanced Features

- In-app messaging system
- Reviews and ratings
- Agency verification
- Subscription plans

### Phase 3: Intelligence & Insights

- AI-powered recommendations
- Lead scoring algorithms
- Advanced analytics dashboard

### Phase 4: Expansion

- MENA region expansion
- Native mobile applications

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- MongoDB or PostgreSQL
- Paymob account (for payments)

### Installation

```bash
# Clone the repository
git clone https://github.com/seif-ashraf-007/rabet.git
cd rabet

# Install dependencies
pnpm install
```

### Development

To develop all apps and packages:

```bash
# Run all apps in development mode
pnpm dev

# Run specific app
pnpm dev --filter=web
pnpm dev --filter=api
```

### Build

To build all apps and packages:

```bash
# Build all apps
pnpm build

# Build specific app
pnpm build --filter=web
pnpm build --filter=api
```

## 🏆 Competitive Advantages

- **Egypt-first approach** - Arabic-first UX, local payment methods
- **Affordable pricing** - Pay-per-lead model accessible to all agencies
- **Quality assurance** - Manual moderation and agency verification
- **Cultural understanding** - Built for Egyptian communication culture

## 🌟 Long-Term Vision

Become the leading trusted business-services marketplace in the Arab world — the default platform where clients and agencies meet with clarity, trust, and opportunity.

## 📝 License

Copyright © 2025 Rabet. All rights reserved.

---

Built with ❤️ for the Egyptian business community
