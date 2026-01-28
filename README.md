# AcademyHub - Tuition Center Management System

A modern, fully-featured tuition center website with integrated CRM for lead management. Built with Next.js, MongoDB, and TailwindCSS for Indian tier-3 cities.

## Features

### 🎯 Public Website
- **Conversion-optimized** homepage with strong CTAs
- Program details for each grade level (UKG-8th)
- Faculty showcase with credentials
- Parent testimonials with real improvements
- FAQ section with schema markup
- Contact page with location map & timings
- WhatsApp & phone CTAs always visible on mobile
- Mobile-first, fast-loading design

### 👨‍💼 Admin CRM
- **Lead Dashboard** with key metrics and analytics
- **Lead Management** with filtering, search, and status tracking
- **Lead Pipeline** (new → contacted → demo → enrolled → not interested)
- **Notes & Follow-up** system for each lead
- **CSV Export** for reporting and analysis
- Real-time lead statistics

### 📱 SEO & Performance
- Local business schema markup (LocalBusiness, FAQ)
- Sitemap and robots.txt for crawlers
- Optimized meta tags on all pages
- Fast LCP for quick page loads
- Mobile-responsive design
- City-based targeting for local SEO

## Tech Stack

- **Frontend**: Next.js 16 (App Router) + React 19
- **Styling**: TailwindCSS v4 + Custom Design System
- **Database**: MongoDB with Mongoose
- **Language**: JavaScript (100% - No TypeScript)
- **Deployment**: Vercel
- **Icons**: Lucide React

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free)

### Setup
1. **Clone & Install**
   ```bash
   git clone <repo>
   cd academyhub
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env.local
   # Add your MONGODB_URI to .env.local
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

## Project Structure

```
academyhub/
├── app/
│   ├── page.jsx                    # Homepage
│   ├── admissions/page.jsx        # Admission form
│   ├── programs/page.jsx          # Programs details
│   ├── faculty/page.jsx           # Faculty showcase
│   ├── testimonials/page.jsx      # Parent testimonials
│   ├── contact/page.jsx           # Contact & location
│   ├── admin/                     # Admin section
│   │   ├── page.jsx               # Admin dashboard
│   │   └── leads/
│   │       ├── page.jsx           # Lead management
│   │       └── [id]/page.jsx      # Lead detail
│   └── api/v1/leads/             # API endpoints
├── components/
│   ├── header.jsx                 # Navigation
│   ├── hero.jsx                   # Homepage hero
│   ├── why-choose-us.jsx         # Trust section
│   ├── programs-preview.jsx       # Programs overview
│   ├── testimonials-preview.jsx   # Testimonials section
│   ├── faq-section.jsx            # FAQ with schema
│   ├── cta-section.jsx            # Call-to-action
│   ├── footer.jsx                 # Footer
│   ├── admission-form.jsx         # Lead capture form
│   └── admin-header.jsx           # Admin navigation
├── lib/
│   ├── mongodb.js                 # DB connection
│   └── models/lead.js             # Lead schema
├── public/
│   ├── robots.txt                 # SEO crawlers
│   └── sitemap.xml                # Site structure
├── SETUP.md                       # Detailed setup guide
└── .env.example                   # Environment template
```

## Key Pages

### Public Site
| Page | Route | Purpose |
|------|-------|---------|
| Homepage | `/` | Hero, why us, programs, testimonials, CTA |
| Programs | `/programs` | Detailed grade-wise curriculum |
| Faculty | `/faculty` | Teacher profiles & credentials |
| Testimonials | `/testimonials` | Parent & student success stories |
| Contact | `/contact` | Location, timings, WhatsApp CTA |
| Admissions | `/admissions` | Lead capture form |

### Admin Site
| Page | Route | Purpose |
|------|-------|---------|
| Dashboard | `/admin` | KPIs & conversion metrics |
| Leads List | `/admin/leads` | All leads with filters |
| Lead Detail | `/admin/leads/[id]` | Status, notes, history |

## API Endpoints

```javascript
// Leads Management
POST   /api/v1/leads              // Create lead
GET    /api/v1/leads              // List leads (filter by grade, status)
GET    /api/v1/leads/:id          // Get lead details
PUT    /api/v1/leads/:id          // Update status & add notes
DELETE /api/v1/leads/:id          // Delete lead
```

## Database Schema

```javascript
Lead {
  _id: ObjectId
  parentName: String
  childName: String
  grade: String (UKG-8th)
  subjects: String[]
  phone: String (unique)
  email: String
  message: String
  status: String (new|contacted|demo|enrolled|not_interested)
  notes: [{ text, addedAt }]
  createdAt: Date
  updatedAt: Date
}
```

## Customization Guide

### Update Center Info
1. **Name & Branding**
   - Search "AcademyHub" and replace with your center name
   - Update logo in components/header.jsx

2. **Contact Details**
   - Phone: Update in header.jsx, footer.jsx, contact.jsx
   - WhatsApp: Update in all CTA sections
   - Email: Update in footer.jsx and API

3. **Location & Timings**
   - Address: Update /app/contact/page.jsx
   - Hours: Update contact page & footer
   - Map: Embed Google Map in contact page

4. **Programs & Fees**
   - Edit /app/programs/page.jsx
   - Update subjects & fees for each grade

5. **Faculty**
   - Update /app/faculty/page.jsx
   - Add/remove faculty members

6. **Colors & Design**
   - Edit /app/globals.css theme variables
   - Primary: Trust/professional blue
   - Secondary: Growth/learning green
   - Accent: Energy/warmth coral

## Performance Tips

- Images auto-optimized by Next.js Image component
- Database queries indexed for speed
- API response times tracked
- Mobile-first design for fast rendering

## SEO Features

✅ Local Business Schema (Organization, LocalBusiness)
✅ FAQ Page with structured data
✅ Sitemap.xml for crawlers
✅ Robots.txt for search engines
✅ Meta tags on all pages
✅ OpenGraph for social sharing
✅ Mobile responsive
✅ Fast page load (LCP optimized)

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import repo in Vercel
3. Add `MONGODB_URI` env variable
4. Deploy with 1-click

## Security

- MongoDB Atlas IP whitelisting
- Unique phone constraints prevent duplicates
- Form validation on client & server
- API rate limiting ready
- CORS headers configured

## Support

For detailed setup instructions, see [SETUP.md](./SETUP.md)

## License

Built for educational institutions. Customizable for your needs.

---

**AcademyHub** - Empowering education, one student at a time.
