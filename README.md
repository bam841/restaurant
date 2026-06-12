# Domilyn's Place - Restaurant & Venue System

A modern, responsive website and management system for **Domilyn's Place**, located in Pinagsibaan, Rosario, Batangas. This project features a welcoming public-facing site and a functional admin dashboard for tracking bookings and finances.

## 🌟 Features

### Public Website
- **Home Page**: Hero section with a welcoming "Rustic & Warm" aesthetic.
- **Buffet Menu**: Categorized display of food offerings with a prominent **₱280 Unlimited Buffet** pricing model.
- **Venue Gallery**: High-quality photo gallery showcasing the event space.
- **Rental Packages**: Clear pricing cards for Day, Evening, and Full-Day rentals.
- **Booking System**: Interactive calendar and reservation request form.

### Admin Dashboard (`/admin`)
- **Overview**: Real-time business metrics (Total Bookings, Revenue, Growth).
- **Recent Activity**: Feed of latest customer requests and system updates.
- **Financial Tracker**: Management interface for monitoring income and expenses with transaction history.
- **Responsive Sidebar**: Optimized navigation for mobile and desktop management.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (Nova Preset)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State/Dates**: [date-fns](https://date-fns.org/)

## 🎨 Design Philosophy
- **Theme**: "Rustic & Warm"
- **Color Palette**: OKLCH-based earth tones (Terracotta primary, Forest Green secondary, Soft Cream backgrounds).
- **Typography**: Clean, professional sans-serif using Next.js Fonts.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation
1. Navigate to the project directory:
   ```bash
   cd restaurant_web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure
```text
src/
├── app/
│   ├── admin/          # Admin Dashboard routes
│   │   ├── finances/   # Financial tracker page
│   │   └── layout.tsx  # Admin sidebar and header
│   ├── bookings/       # Public booking page
│   ├── menu/           # Buffet menu page
│   ├── venue/          # Venue gallery and pricing
│   ├── globals.css     # Theme variables & Tailwind styles
│   └── layout.tsx      # Global Navbar & Footer
├── components/
│   ├── ui/             # Shadcn reusable components
│   ├── navbar.tsx      # Responsive navigation
│   └── footer.tsx      # Global footer
└── lib/                # Utility functions (cn helper)
```

## ☁️ Deployment (Vercel)

To deploy this project to Vercel:
1. Push the code to a GitHub repository.
2. Import the project into Vercel.
3. **Framework Preset**: Select **Next.js**.
4. **Environment Variables**: Add your database keys later when ready for live data.
5. Click **Deploy**.

## 📝 Future Database Integration (Supabase)
This project is currently using mock data. To make it "live":
1. Initialize a [Supabase](https://supabase.com/) project.
2. Create tables for `bookings` and `transactions`.
3. Update the `handleSubmit` functions in `bookings/page.tsx` and the data fetching in `admin/page.tsx` to use the Supabase client.

---
Built with ❤️ by Bamz (Local Freelancer)
