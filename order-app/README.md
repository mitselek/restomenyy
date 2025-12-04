# Restaurant Group Order Collector

A Next.js application for collecting group restaurant orders with real-time price calculation, edit capability, and email notifications.

## Features

- ✅ Real-time price calculation as users select items
- ✅ Edit capability - users can modify their order after submission
- ✅ Duplicate prevention - one order per email address
- ✅ Mobile-friendly responsive design
- ✅ Email notifications sent to admin
- ✅ Auto-save to localStorage
- ✅ Professional UI with Tailwind CSS

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your values:

```env
RESEND_API_KEY=re_your_api_key_here
ADMIN_EMAIL=your-email@example.com
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

#### Getting a Resend API Key:

1. Go to [https://resend.com](https://resend.com)
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key to your `.env.local` file

**Free tier includes:** 100 emails/day, 3,000 emails/month

### 3. Update Menu Data

Edit `/data/menu.ts` with your actual restaurant menu:

1. Visit https://www.odessaresto.ee/menyu
2. Copy the menu items with prices
3. Replace the sample data in `menu.ts` with actual items
4. Keep the same structure: `{ id, name, price, category, description }`

Example:

```typescript
{
  name: "Main Courses",
  items: [
    {
      id: "m1",
      name: "Grilled Salmon",
      price: 18.00,
      category: "Main Courses",
      description: "With seasonal vegetables"
    },
    // ... more items
  ]
}
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing Checklist

Before deploying, test the following:

- [ ] Test with actual menu data (at least 5 items with different prices)
- [ ] Verify price calculation accuracy (test with multiple items, verify totals)
- [ ] Test on mobile device or responsive mode
- [ ] Submit a test order and confirm email is received
- [ ] Try to submit duplicate order with same email (should be prevented)
- [ ] Edit an existing order and verify update email
- [ ] Clear order and verify localStorage is cleared
- [ ] Test with empty selections (should show validation error)
- [ ] Test with very large orders (10+ items)
- [ ] Test with special characters in name field

## Deployment to Vercel

### 1. Install Vercel CLI (optional)

```bash
npm i -g vercel
```

### 2. Deploy via Vercel Dashboard (Recommended)

1. Push your code to GitHub
2. Go to [https://vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `RESEND_API_KEY`
   - `ADMIN_EMAIL`
   - `NEXT_PUBLIC_APP_URL` (will be your Vercel URL)
6. Click "Deploy"

### 3. Or Deploy via CLI

```bash
vercel
```

Follow the prompts and add environment variables when asked.

### 4. Update Environment Variables

After deployment, update `NEXT_PUBLIC_APP_URL` in Vercel dashboard to your actual deployment URL (e.g., `https://your-app.vercel.app`).

## Usage Instructions for Participants

Share this message with your group:

---

**How to Submit Your Order:**

1. Visit [YOUR_DEPLOYED_URL]
2. Enter your name and email address
3. Browse the menu and use +/- buttons to select items
4. Your total will be calculated automatically
5. Click "Submit Order"
6. You'll receive a confirmation message

**To Edit Your Order:**

1. Visit the same URL
2. Your previous order will load automatically
3. Make your changes
4. Click "Update Order"

**Important Notes:**

- Your order is saved automatically as you make changes
- You can only submit one order per email address
- To completely start over, click "Clear Order"

---

## Troubleshooting

### Email Not Sending

**Check:**
- Resend API key is correct in `.env.local`
- ADMIN_EMAIL is set correctly
- You haven't exceeded Resend's free tier limits (100/day)

**Solution:**
```bash
# Verify environment variables are loaded
echo $RESEND_API_KEY
echo $ADMIN_EMAIL
```

### Duplicate Prevention Not Working

**Cause:** Orders are stored in-memory. When the server restarts, the list is cleared.

**Solution:** For production use, implement a database (Supabase, PostgreSQL, etc.) to persist orders. See "Upgrading to Database Storage" below.

### Menu Not Displaying

**Check:**
- `/data/menu.ts` has valid TypeScript syntax
- All items have required fields: `id`, `name`, `price`, `category`
- No duplicate IDs

### Page Not Loading

**Check:**
- Node.js version is 18+ (`node --version`)
- All dependencies installed (`npm install`)
- No TypeScript errors (`npm run build`)

## Upgrading to Database Storage

For persistent storage beyond in-memory (survives server restarts, works with multiple server instances):

### Option 1: Supabase (Recommended)

1. Create a free Supabase account at [https://supabase.com](https://supabase.com)
2. Create a new table `orders`:
   ```sql
   create table orders (
     id uuid default uuid_generate_v4() primary key,
     email text unique not null,
     name text not null,
     items jsonb not null,
     created_at timestamp with time zone default now(),
     updated_at timestamp with time zone default now()
   );
   ```
3. Install Supabase client: `npm install @supabase/supabase-js`
4. Update API route to use Supabase instead of Map

### Option 2: Vercel Postgres

1. Enable Vercel Postgres in your Vercel project
2. Follow similar steps to create orders table
3. Use `@vercel/postgres` package

## Extracting Menu from Website

If you need help extracting the menu from the restaurant website:

### Method 1: Manual Copy

1. Visit the restaurant website
2. Open browser DevTools (F12)
3. Use "Select Element" tool to inspect menu items
4. Copy text and prices into `menu.ts` format

### Method 2: Browser Console

```javascript
// Run in browser console on restaurant menu page
const menuItems = [];
document.querySelectorAll('.menu-item').forEach((item, index) => {
  const name = item.querySelector('.name')?.textContent;
  const price = item.querySelector('.price')?.textContent;
  menuItems.push({
    id: `item${index}`,
    name: name,
    price: parseFloat(price.replace(/[^0-9.]/g, '')),
    category: 'Category Name'
  });
});
console.log(JSON.stringify(menuItems, null, 2));
```

## Architecture Overview

### File Structure

```
order-app/
├── app/
│   ├── api/
│   │   └── submit-order/
│   │       └── route.ts          # API endpoint for order submission
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main order form page
├── data/
│   └── menu.ts                   # Restaurant menu data
├── .env.local.example            # Environment variables template
├── .env.local                    # Your environment variables (gitignored)
├── package.json                  # Dependencies
├── tailwind.config.ts            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

### Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Email:** Resend
- **Deployment:** Vercel
- **Storage:** In-memory Map (upgrade to database recommended)

## Cost Breakdown

**Completely Free for Your Use Case:**

- Next.js: Free
- Vercel Hosting: Free tier (sufficient for 20 people)
- Resend: Free tier (100 emails/day = enough for 20 people + updates)
- Tailwind CSS: Free

## Security Considerations

**Current Implementation:**

- ✅ Input validation
- ✅ Email format validation
- ✅ HTTPS via Vercel
- ⚠️ No authentication (anyone with link can submit)
- ⚠️ In-memory storage (not persistent)

**For Production Use:**

Consider adding:
- Rate limiting
- CAPTCHA for spam prevention
- Admin dashboard with password protection
- Database storage
- Order deadline functionality

## Support

For issues or questions:

1. Check this README's Troubleshooting section
2. Review Next.js documentation: https://nextjs.org/docs
3. Check Resend documentation: https://resend.com/docs
4. Review Vercel deployment docs: https://vercel.com/docs

## License

MIT License - Feel free to use and modify for your needs.
