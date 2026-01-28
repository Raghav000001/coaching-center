# AcademyHub - Setup Guide

## Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier available)
- Vercel account for deployment

## Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/academyhub?retryWrites=true&w=majority

# Next.js
NODE_ENV=development
```

## Local Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup MongoDB**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account
   - Create a cluster
   - Get your connection string
   - Add it to `.env.local` as `MONGODB_URI`

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Public site: http://localhost:3000
   - Admin dashboard: http://localhost:3000/admin

## Project Structure

```
/app
  /admissions          # Admission form page
  /admin               # Admin dashboard
    /leads            # Lead management
      /[id]           # Lead detail page
  /api/v1/leads       # Lead API endpoints
  /contact            # Contact page
  /faculty            # Faculty page
  /programs           # Programs page
  /testimonials       # Testimonials page
  page.jsx            # Homepage

/components
  - Header & Footer
  - Forms & CRM components
  - Section components

/lib
  /models/lead.js     # MongoDB lead schema
  mongodb.js          # Database connection

/public
  robots.txt          # SEO robots file
  sitemap.xml         # Sitemap for SEO
```

## Features

### Public Website
- Homepage with hero, why choose us, programs preview
- Programs detailed page
- Faculty showcase
- Testimonials
- Contact page with timings & location
- Admission enquiry form
- FAQ section with schema markup
- Local SEO optimized

### Admin CRM
- Dashboard with key metrics
- Lead list with filtering & search
- Lead detail view
- Status pipeline (new → contacted → demo → enrolled)
- Notes for follow-up
- CSV export functionality
- Real-time statistics

## API Endpoints

### Leads Management
- `POST /api/v1/leads` - Create new lead
- `GET /api/v1/leads` - Get all leads (with filters)
- `GET /api/v1/leads/[id]` - Get lead details
- `PUT /api/v1/leads/[id]` - Update lead status & add notes
- `DELETE /api/v1/leads/[id]` - Delete lead

## Database Schema

### Lead Model
```javascript
{
  _id: ObjectId,
  parentName: String (required),
  childName: String (required),
  grade: String (enum: ['UKG', 'LKG', 'KG', 'Class 1-8']),
  subjects: [String],
  phone: String (required, unique),
  email: String,
  message: String,
  status: String (enum: ['new', 'contacted', 'demo', 'enrolled', 'not_interested']),
  notes: [
    {
      text: String,
      addedAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## Customization

### Update Center Details
- **Name**: Search for "AcademyHub" and replace with your center name
- **Contact**: Update phone numbers in components/header.jsx and footer.jsx
- **Location**: Update address in /app/contact/page.jsx and homepage schema
- **Programs**: Edit subjects and fees in /app/programs/page.jsx
- **Faculty**: Update faculty details in /app/faculty/page.jsx

### Colors & Branding
Edit theme colors in `/app/globals.css`:
- Primary: #4A5F8C (trust, professional)
- Secondary: #8FA96D (growth, learning)
- Accent: #E17B5C (energy, warmth)

### SEO
- Update sitemap.xml with your domain
- Update schema.org LocalBusiness data in /app/page.jsx
- Customize meta descriptions for each page

## Deployment to Vercel

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import GitHub repository
4. Add environment variable: `MONGODB_URI`
5. Deploy!

## Best Practices

1. **Regular Backups**: Export leads regularly as CSV
2. **Lead Follow-up**: Review new leads daily
3. **Content Updates**: Keep testimonials and faculty info current
4. **Mobile Testing**: Test on mobile devices (WhatsApp CTA important)
5. **Performance**: Monitor LCP score and optimize images

## Support & Troubleshooting

### MongoDB Connection Issues
- Verify MONGODB_URI format
- Check IP whitelist in MongoDB Atlas
- Ensure cluster is active

### Lead Form Not Submitting
- Check browser console for errors
- Verify MongoDB connection
- Check phone number format (10 digits)

### Admin Dashboard Empty
- Verify MongoDB connection
- Check if leads exist in database
- Clear browser cache

## Contact for Support
For any issues or questions, contact AcademyHub admin team.
