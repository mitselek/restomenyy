# Deployment Guide - Get Running in 30 Minutes

This guide will get your restaurant order collector live and ready for 20 people in under 30 minutes.

## Prerequisites (5 minutes)

- [ ] GitHub account
- [ ] Vercel account (free) - [https://vercel.com](https://vercel.com)
- [ ] Resend account (free) - [https://resend.com](https://resend.com)

## Step 1: Set Up Email Service (5 minutes)

### Create Resend Account

1. Go to [https://resend.com](https://resend.com)
2. Click "Start Building" or "Sign Up"
3. Sign up with GitHub (easiest) or email
4. Verify your email address

### Get API Key

1. Once logged in, go to "API Keys" in sidebar
2. Click "Create API Key"
3. Name it: "Restaurant Orders"
4. Select permission: "Sending access"
5. Click "Create"
6. **COPY THE KEY** - you won't see it again!
7. Save it somewhere safe temporarily

**Important:** The free tier gives you 100 emails/day and 3,000/month - perfect for 20 people!

## Step 2: Update Menu Data (10 minutes)

### Extract Menu from Website

1. Open `/order-app/data/menu.ts` in your code editor
2. Visit [https://www.odessaresto.ee/menyu](https://www.odessaresto.ee/menyu)
3. For each menu item, copy the name and price
4. Update the `menuData` array following this format:

```typescript
{
  name: "Category Name",
  items: [
    {
      id: "unique-id",      // e.g., "m1", "m2", "s1", "s2"
      name: "Dish Name",
      price: 12.50,          // Price in EUR
      category: "Category Name",
      description: "Optional description"
    }
  ]
}
```

### Quick Copy Template

Here's a quick way to structure it:

```typescript
export const menuData: MenuCategory[] = [
  {
    name: "Starters",
    items: [
      { id: "s1", name: "Item from website", price: 7.50, category: "Starters" },
      { id: "s2", name: "Item from website", price: 8.00, category: "Starters" },
    ]
  },
  // ... add more categories
]
```

**Pro tip:** You only need the categories and items that people will actually order from!

## Step 3: Push to GitHub (3 minutes)

### If you haven't already:

```bash
# Navigate to the order-app directory
cd order-app

# Initialize git if needed
git init

# Add all files
git add .

# Commit
git commit -m "Initial restaurant order app"

# Create GitHub repo and push
gh repo create restaurant-orders --public --source=. --push
```

### Or manually:

1. Create a new repository on GitHub
2. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/restaurant-orders.git
git branch -M main
git push -u origin main
```

## Step 4: Deploy to Vercel (7 minutes)

### Connect GitHub Repository

1. Go to [https://vercel.com](https://vercel.com)
2. Click "New Project" or "Add New" → "Project"
3. Click "Import Git Repository"
4. Find and select your `restaurant-orders` repository
5. Click "Import"

### Configure Build Settings

Vercel should auto-detect Next.js. Verify these settings:

- **Framework Preset:** Next.js
- **Root Directory:** `order-app` (if your app is in a subdirectory)
- **Build Command:** `next build`
- **Output Directory:** `.next`

### Add Environment Variables

Before clicking "Deploy", add these environment variables:

1. Click "Environment Variables" section
2. Add three variables:

**Variable 1:**
- Name: `RESEND_API_KEY`
- Value: `[Paste your Resend API key from Step 1]`
- Environment: Production, Preview, Development (all checked)

**Variable 2:**
- Name: `ADMIN_EMAIL`
- Value: `[Your email where you want to receive orders]`
- Environment: Production, Preview, Development (all checked)

**Variable 3:**
- Name: `NEXT_PUBLIC_APP_URL`
- Value: Leave blank for now (we'll update after deployment)
- Environment: Production, Preview, Development (all checked)

### Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for build to complete
3. You'll see "Congratulations!" when done

### Update App URL

1. Copy your deployment URL (e.g., `https://restaurant-orders.vercel.app`)
2. Go to Settings → Environment Variables
3. Edit `NEXT_PUBLIC_APP_URL`
4. Paste your deployment URL
5. Click "Save"
6. Go to Deployments → Click "..." on latest → "Redeploy"

## Step 5: Test Everything (5 minutes)

### Test Checklist

Visit your deployed URL and test:

1. **Load Test:**
   - [ ] Page loads correctly
   - [ ] Menu items display
   - [ ] Mobile view works (resize browser)

2. **Order Test:**
   - [ ] Enter name and email
   - [ ] Select 2-3 items
   - [ ] Verify total calculates correctly
   - [ ] Click "Submit Order"
   - [ ] Check for success message
   - [ ] **Check your email** for order notification

3. **Edit Test:**
   - [ ] Refresh the page
   - [ ] Your order should auto-load
   - [ ] Change quantities
   - [ ] Click "Update Order"
   - [ ] Check for update email

4. **Duplicate Prevention:**
   - [ ] Clear browser localStorage
   - [ ] Try to submit with same email
   - [ ] Should see "already submitted" error

### If Email Doesn't Arrive:

1. Check spam folder
2. Verify `ADMIN_EMAIL` is correct in Vercel
3. Check Resend dashboard for delivery status
4. Verify `RESEND_API_KEY` is correct
5. Check Vercel function logs: Deployments → Your deployment → Functions

## Step 6: Share with Your Group

### Message Template

```
Hi everyone!

Please submit your order for [Restaurant Name] using this link:
🔗 [YOUR_VERCEL_URL]

Instructions:
1. Enter your name and email
2. Select your items (your total is calculated automatically)
3. Click "Submit Order"

You can edit your order anytime by revisiting the link - it will auto-load your previous order.

Deadline: [DATE/TIME]

Questions? Reply to this message!
```

### Pro Tips

- **QR Code:** Generate a QR code for your URL at [https://qr-code-generator.com](https://qr-code-generator.com)
- **Short URL:** Use [https://tinyurl.com](https://tinyurl.com) to create a memorable link
- **Reminders:** Send reminder 24 hours before deadline

## Troubleshooting

### Build Failed

**Check:**
- TypeScript errors in code
- Missing dependencies
- Incorrect `menu.ts` syntax

**Solution:**
```bash
# Test locally first
npm run build

# Fix any errors shown
```

### 500 Error on Submit

**Check Vercel Logs:**
1. Go to Vercel dashboard
2. Click your project
3. Go to "Deployments"
4. Click latest deployment
5. Click "Functions"
6. Look for errors in `/api/submit-order`

**Common Issues:**
- Missing `RESEND_API_KEY`
- Invalid API key
- Missing `ADMIN_EMAIL`

### Orders Not Persisting

**This is expected!** Orders are stored in-memory and will clear when:
- Vercel function goes to sleep (after inactivity)
- Deployment is updated
- Multiple serverless instances

**Solution:** This is fine for a one-time event with 20 people. For frequent use, add database storage (see README.md).

### Email Issues

**"Invalid API Key" Error:**
- Re-check your Resend API key
- Make sure you copied it completely
- Try creating a new API key

**"Rate Limit" Error:**
- You've exceeded 100 emails/day on free tier
- Wait 24 hours or upgrade Resend plan

**Emails to Gmail/Outlook Going to Spam:**
- This is normal for free tier
- Tell recipients to check spam
- For production, verify a custom domain in Resend

## Post-Deployment Checklist

- [ ] Tested order submission
- [ ] Received test email
- [ ] Tested on mobile device
- [ ] Tested edit functionality
- [ ] Menu data is accurate
- [ ] Shared link with group
- [ ] Set a deadline (optional)

## Monitoring During Event

### Check Order Status

Since there's no admin dashboard (by design for speed), you can:

1. **Email Inbox:** All orders arrive via email
2. **Vercel Analytics:** See page views (Settings → Analytics)
3. **Function Logs:** See submission activity (Deployments → Functions)

### If Someone Has Issues:

1. **Can't load page:** Check Vercel status, verify URL
2. **Email already used:** They need to revisit page (order auto-loads)
3. **Total seems wrong:** Verify menu prices in `menu.ts`
4. **Didn't receive confirmation:** Check they clicked submit and saw success message

## After the Event

### Export Orders

All orders are in your email inbox. To create a spreadsheet:

1. Search email for subject: "Order from"
2. Copy order details from each email
3. Paste into Excel/Google Sheets

Or use this format:

| Name | Email | Items | Total |
|------|-------|-------|-------|
| ... | ... | ... | ... |

### Calculate Final Total

Sum all order totals from emails to get the complete bill.

## Next Steps (Optional)

If you want to enhance the app:

- [ ] Add admin dashboard to view all orders
- [ ] Add database storage (Supabase/Postgres)
- [ ] Add order deadline enforcement
- [ ] Add payment integration
- [ ] Add order confirmation emails to users
- [ ] Add dietary restrictions field
- [ ] Add order notes/special requests

See README.md for implementation guides.

## Success! 🎉

Your restaurant order collector is now live and ready for your group!

**Your URLs:**
- App: [YOUR_VERCEL_URL]
- Vercel Dashboard: [https://vercel.com/dashboard](https://vercel.com/dashboard)
- Resend Dashboard: [https://resend.com/dashboard](https://resend.com/dashboard)

**Remember:**
- All orders arrive via email to `ADMIN_EMAIL`
- Free tier supports 100 emails/day
- Orders persist during active session
- Users can edit via same link

Enjoy your meal! 🍽️
