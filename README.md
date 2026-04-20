# Nos Délices Camerounais - Static Website

A beautiful, responsive, and production-ready Next.js website for a Cameroonian pastry shop selling authentic crepes, cakes, and other pastries from Cameroon.

## Features

✨ **Modern Design with Cameroonian Flavor**
- Vibrant color scheme with pastry-themed gradients (Orange, Pink, Gold)
- Smooth animations and transitions
- Fully responsive design for mobile, tablet, and desktop
- Professional layout celebrating Cameroonian culture

🍰 **Showcase Authentic Cameroonian Products**
- 6 sample products featuring Cameroonian specialties
- Crêpe Banane-Miel (Banana & Honey)
- Gâteau Chocolat Noir (Dark Chocolate Cake)
- Tarte Fruits Tropicaux (Tropical Fruits Tart)
- Beignets Sucrés (Sweet Fried Pastries)
- Pain au Chocolat
- Amandes Grillées (Roasted Almonds)
- Product cards with ratings
- Product filtering by category

📱 **Multi-Page Architecture**
- **Home**: Hero section with featured Cameroonian products
- **Services/Products**: Complete product catalog with filtering
- **About**: Cameroonian company story, values, and specialties
- **Contact**: Multiple contact methods for Cameroon + contact form + locations in Yaoundé & Douala

💌 **Multiple Contact Channels**
- Email
- Phone (+237 country code)
- WhatsApp
- Physical locations in Yaoundé and Douala

🎨 **Cameroonian Design Elements**
- Custom gradient backgrounds
- Authentic product descriptions
- References to Cameroonian locations and ingredients
- Culturally appropriate messaging
- Interactive hover effects and animations

⚡ **Performance**
- Static site generation with Next.js
- Optimized CSS with Tailwind
- Fast loading times
- SEO optimized for French audience

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS animations + Tailwind utilities
- **Language**: French (Français)
- **Build**: Static export

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000` to see your Cameroonian pastry shop site.

### Build for Production

```bash
npm run build
```

This generates a static site in the `out` directory that can be deployed anywhere.

## Project Structure

```
app/
├── components/
│   ├── Navigation.tsx      # Header with navigation
│   ├── ProductCard.tsx     # Reusable product card
│   └── Footer.tsx          # Footer with Cameroonian info
├── config/
│   └── colors.ts           # Color configuration
├── data/
│   └── products.ts         # Sample Cameroonian products
├── about/
│   └── page.tsx            # About page - Company story
├── contact/
│   └── page.tsx            # Contact page - Multiple methods
├── services/
│   └── page.tsx            # Services/products page
├── page.tsx                # Home page
├── layout.tsx              # Root layout
└── globals.css             # Global styles + animations
```

## Customization

### Company Information
- Change company name in Navigation and Footer
- Update social links and contact info
- Add your own logos and branding

### Products
Edit `app/data/products.ts` to:
- Add, remove, or modify product listings
- Update prices (currently in EUR, can be changed to XAF)
- Change product descriptions
- Add new product categories

### Content
Edit page files (`.tsx`) to customize:
- Text and descriptions
- Headings and titles
- Images and icons
- Contact information

### Locations
Update `app/contact/page.tsx` with your actual Cameroon locations:
- Office addresses (Yaoundé, Douala, etc.)
- Phone numbers (+237 format)
- Business hours
- Directions

### Colors & Theme
Customize in `tailwind.config.js`:
- Primary colors
- Font families
- Animations
- Spacing

## Deployment

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel automatically deploys on every push

### Option 2: Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

### Option 3: Any Static Host
1. Build the project: `npm run build`
2. Upload the `out` folder to your hosting

## Future Enhancements

Recommended improvements:
- Add real product photos from Cameroon
- Implement e-commerce functionality
- Add customer testimonials from Yaoundé/Douala
- Integrate WhatsApp Business API for orders
- Add blog/recipe section
- Implement order tracking system
- Add delivery tracking
- Social media integration (Facebook, Instagram, TikTok)
- Multi-language support (French/English)
- Payment gateway integration

## Cameroon-Specific Notes

- Language: All content is in French (official language)
- Currency: Can use EUR or XAF (Central African CFA Franc)
- Phone Format: +237 (Cameroon country code)
- Locations: Yaoundé (Capital) and Douala (Business Hub)
- Contact Methods: WhatsApp is very popular in Cameroon

## License

This project is open source and available under the MIT License.

---

**Made with ❤️ for Cameroon** 🍰✨ 🇨🇲