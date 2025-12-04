# Quick Start - 5 Minutes to Local Development

Get the app running locally in 5 minutes.

## Step 1: Install Dependencies (2 minutes)

```bash
cd order-app
npm install
```

## Step 2: Set Up Environment (1 minute)

```bash
# Copy example environment file
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
# Get free API key from https://resend.com
RESEND_API_KEY=re_your_api_key_here

# Your email to receive orders
ADMIN_EMAIL=your-email@example.com

# Local development URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Don't have Resend API key yet?**

1. Go to [https://resend.com](https://resend.com)
2. Sign up (takes 2 minutes)
3. Go to "API Keys" → "Create API Key"
4. Copy and paste into `.env.local`

## Step 3: Update Menu (1 minute)

Edit `data/menu.ts` with real menu items or use the sample data for testing.

## Step 4: Start Development Server (1 minute)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## That's It! 🚀

You should see the order form. Try:

1. Enter your name and email
2. Select some menu items
3. Watch the total calculate
4. Click "Submit Order"
5. Check your email for notification

## Next Steps

- Update `data/menu.ts` with real menu
- Test on mobile (open localhost on phone via network)
- When ready, follow `DEPLOYMENT_GUIDE.md` to deploy to Vercel

## Testing Without Email

Comment out the email sending in `app/api/submit-order/route.ts`:

```typescript
// await sendOrderEmail({
//   name,
//   email,
//   orderDetails,
//   total,
//   isEdit,
// })
```

Orders will still work, just without email notifications.

## Common Issues

### Port 3000 Already in Use

```bash
# Use different port
npm run dev -- -p 3001
```

### TypeScript Errors

```bash
# Check for errors
npm run build

# If errors, fix and try again
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## File Structure

```
order-app/
├── app/
│   ├── api/submit-order/route.ts  # Order submission endpoint
│   ├── page.tsx                   # Main order form
│   └── layout.tsx                 # Layout wrapper
├── data/
│   └── menu.ts                    # 👈 EDIT THIS with your menu
├── .env.local                     # 👈 EDIT THIS with your keys
└── package.json
```

## Development Tips

### Auto-Save

The app auto-saves orders to localStorage as users type. Test by:

1. Select items
2. Refresh page
3. Items should still be selected

### Mobile Testing

Get your local IP:

```bash
# Mac/Linux
ifconfig | grep "inet "

# Windows
ipconfig
```

Visit `http://YOUR_IP:3000` on your phone (must be on same WiFi).

### Hot Reload

Next.js automatically reloads when you save files. Make changes to `app/page.tsx` and see them instantly!

## Ready to Deploy?

See `DEPLOYMENT_GUIDE.md` for full deployment instructions.
