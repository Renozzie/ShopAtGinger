# ShopATGinger - E-commerce Platform

A modern, full-featured e-commerce platform for handcrafted jewelry built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Frontend
- 🏠 **Homepage** with promotional banners, featured collections, and categorized products
- 🛍️ **Product Catalog** with advanced filtering, sorting, and search
- 📱 **Responsive Design** optimized for mobile, tablet, and desktop
- 🛒 **Shopping Cart** with quantity management and real-time totals
- ❤️ **Wishlist** functionality for logged-in users
- 👤 **User Authentication** with Supabase Auth
- 💳 **Secure Checkout** with Razorpay payment integration
- 📦 **Order Tracking** and order history
- ⭐ **Product Reviews** and ratings system

### Backend
- 🗄️ **Supabase Database** with PostgreSQL
- 🔐 **Row Level Security** for data protection
- 🖼️ **Image Storage** with Supabase Storage
- 🔄 **Real-time Updates** with Supabase subscriptions
- 📧 **Email Notifications** with Supabase Edge Functions

### Payment Integration
- 💰 **Razorpay Integration** for secure payments
- 🇮🇳 **Multi-currency Support** (INR, USD, etc.)
- 🔒 **PCI Compliant** payment processing
- 📱 **Mobile-optimized** checkout flow

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **Payment**: Razorpay
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Razorpay account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shopatginger
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Copy your project URL and anon key
   - Run the database migrations in the Supabase SQL editor

4. **Set up Razorpay**
   - Create a Razorpay account
   - Get your Key ID and Key Secret from the dashboard
   - Configure webhook endpoints for payment verification

5. **Environment Variables**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your environment variables:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

## Database Schema

The application uses the following main tables:

- **categories**: Product categories (Earrings, Necklaces, etc.)
- **products**: Product catalog with images, pricing, and inventory
- **user_profiles**: Extended user information
- **cart_items**: Shopping cart functionality
- **wishlist_items**: User wishlists
- **orders**: Order management
- **order_items**: Order line items
- **reviews**: Product reviews and ratings

## Payment Flow

1. **Cart Review**: Users review items in their cart
2. **Checkout Form**: Users fill in shipping and contact details
3. **Payment Initiation**: Razorpay checkout modal opens
4. **Payment Processing**: Secure payment through Razorpay
5. **Order Creation**: Order is created in database upon successful payment
6. **Confirmation**: User receives order confirmation with tracking details

## Deployment

### Frontend (Netlify/Vercel)
```bash
npm run build
```

### Backend (Supabase)
- Database migrations are automatically applied
- Edge Functions are deployed to Supabase
- Environment variables are configured in Supabase dashboard

## Security Features

- **Row Level Security** on all database tables
- **JWT Authentication** with Supabase Auth
- **Secure Payment Processing** with Razorpay
- **Input Validation** on all forms
- **CORS Protection** on API endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@shopatginger.com or create an issue in the repository.