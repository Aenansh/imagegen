# ImageGen

A modern web application built with Next.js 15 for generating and managing images. This project leverages cutting-edge technologies to provide a seamless user experience.

## 🚀 Features

- **Next.js 15** - Latest React framework with Turbopack for fast development
- **TypeScript** - Type-safe development experience
- **Tailwind CSS** - Utility-first styling framework
- **Form Handling** - React Hook Form with Zod validation
- **Database** - MongoDB integration with Mongoose
- **Authentication** - Secure password hashing with bcryptjs
- **UI Components** - Radix UI components with customizable styling
- **Icons** - Lucide React for consistent iconography
- **HTTP Client** - Axios for API requests

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Next.js 15.5.3** - Full-stack React framework
- **TypeScript** - JavaScript with static typing
- **Tailwind CSS 4** - CSS framework
- **Radix UI** - Accessible component library
- **React Hook Form** - Form state management
- **Lucide React** - Icon library

### Backend
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Axios** - HTTP client

### Development Tools
- **ESLint** - Code quality and style enforcement
- **Turbopack** - Next-generation bundler for faster builds

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aenansh/imagegen.git
   cd imagegen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory with necessary configuration:
   ```
   MONGODB_URI=your_mongodb_connection_string
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🏗️ Project Structure

```
imagegen/
├── app/                  # Next.js app directory
│   ├── layout.tsx       # Root layout component
│   └── globals.css      # Global styles
├── components/          # Reusable React components
├── lib/                 # Utility functions and helpers
├── models/              # Database models (Mongoose schemas)
├── utils/               # Additional utility functions
├── public/              # Static assets
├── components.json      # UI component configuration
├── next.config.ts       # Next.js configuration
├── tailwind.config.ts   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
├── postcss.config.mjs   # PostCSS configuration
└── package.json         # Project dependencies
```

## 📝 Available Scripts

- **`npm run dev`** - Start the development server with Turbopack
- **`npm run build`** - Build the application for production with Turbopack
- **`npm start`** - Start the production server
- **`npm run lint`** - Run ESLint to check code quality

## 🎨 Styling

This project uses **Tailwind CSS 4** for styling with the following features:
- Utility-first CSS approach
- Dark mode support (configurable)
- Custom theme configuration available in `tailwind.config.ts`
- Integrated with PostCSS for advanced CSS features

## 📦 Dependencies Overview

### Key Dependencies
- `next@15.5.3` - React framework
- `react@19.1.0` & `react-dom@19.1.0` - UI library
- `tailwindcss@4` - Styling
- `mongoose@8.18.1` - Database ORM
- `react-hook-form@7.63.0` - Form management
- `zod@4.1.11` - Schema validation
- `axios@1.12.2` - HTTP requests
- `bcryptjs@3.0.2` - Password hashing
- `@radix-ui/*` - Accessible UI components
- `lucide-react@0.544.0` - Icon library

## 🔒 Security Features

- **Password Hashing** - bcryptjs for secure password storage
- **Form Validation** - Zod schema validation
- **Type Safety** - TypeScript for compile-time error checking

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [React Documentation](https://react.dev) - React fundamentals
- [Tailwind CSS Docs](https://tailwindcss.com/docs) - Styling guide
- [Mongoose Documentation](https://mongoosejs.com) - Database modeling

## 🚀 Deployment

### Deploy on Vercel

The easiest way to deploy ImageGen is using the [Vercel Platform](https://vercel.com):

1. Push your code to a GitHub repository
2. Import the project into Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Set your environment variables in the Vercel dashboard
5. Deploy with a single click

For detailed deployment instructions, check the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Contact

For questions or suggestions, please reach out through GitHub Issues or contact the project owner directly.

---

**Happy coding! 🎉**
