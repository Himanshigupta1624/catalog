# Elegant Collection - Clothing Catalog Website

A modern, visually attractive catalog website built with Next.js and Tailwind CSS, featuring traditional and contemporary clothing collections.

## 🌟 Features

- **Responsive Design**: Beautiful, mobile-first design that works on all devices
- **Modern UI**: Gradient backgrounds, smooth animations, and glass morphism effects
- **Category Filtering**: Filter products by categories including shirts, coats, lenghas, sarees, pants, kids wear, and anarkali suits
- **Search Functionality**: Real-time search across product names and descriptions
- **Interactive Cards**: Hover effects and smooth transitions for better user experience
- **Featured Products**: Highlighted showcase of best products on homepage

## 🛍️ Product Categories

- **Shirts**: Classic and casual shirts for all occasions
- **Coats**: Winter coats, trench coats, and leather jackets
- **Lenghas**: Traditional and designer lehengas for special events
- **Sarees**: Silk, cotton, and designer sarees
- **Pants**: Formal trousers, casual chinos, and palazzo pants
- **Kids Wear**: Adorable clothing for children
- **Anarkali Suits**: Elegant anarkali suits with modern cuts

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd catalog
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

## 📦 Build and Deploy

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your project into Vercel
3. Vercel will automatically detect it's a Next.js project and deploy it
4. Your site will be live in minutes!

### Manual Deployment Steps

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts to deploy

## 🎨 Customization

### Adding New Products

Edit `src/data/products.ts` to add new products:

```typescript
{
  id: 22,
  name: "Your Product Name",
  category: "category-name",
  price: "$99",
  image: "https://your-image-url.com",
  description: "Product description",
  featured: true // Optional: to feature on homepage
}
```

### Styling

The project uses Tailwind CSS for styling. Custom styles are in `src/app/globals.css`.

### Adding New Categories

1. Add the category to `categories` array in `src/data/products.ts`
2. Add products with the new category
3. Update the category icons in the homepage if desired

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel
- **Icons**: Unicode emojis and symbols

## 📱 Pages

- **Homepage** (`/`): Hero section, featured products, category preview
- **Catalog** (`/catalog`): Full product catalog with filtering and search

## 🎯 Performance Features

- Image optimization with Next.js Image component
- Static generation for better performance
- Responsive images with proper sizing
- Smooth animations and transitions
- Efficient filtering and search

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

---

**Built with ❤️ using Next.js and Tailwind CSS**
