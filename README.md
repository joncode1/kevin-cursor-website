# Agora Real Estate Website

A modern, responsive React website for a real estate company, built to showcase properties and connect clients with real estate professionals.

## 🏠 Features

- **Modern Design**: Clean, professional interface with responsive design
- **Property Listings**: Browse and search properties with advanced filtering
- **Property Details**: Detailed property pages with image galleries and features
- **Search Functionality**: Advanced property search with location, type, price, and bedroom filters
- **Contact Forms**: Interactive contact forms for client inquiries
- **Team Profiles**: Meet the team section with agent information
- **Mobile Responsive**: Fully responsive design that works on all devices
- **Professional Layout**: Header navigation, footer, and organized page structure

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14.0 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agora-real-estate
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header/         # Navigation header
│   ├── Footer/         # Site footer
│   ├── HeroSection/    # Homepage hero section
│   ├── SearchBar/      # Property search component
│   ├── PropertyCard/   # Property listing card
│   ├── ImageGallery/   # Property image gallery
│   └── ContactForm/    # Contact form component
├── pages/              # Page components
│   ├── Home/           # Homepage
│   ├── Properties/     # Property listings page
│   ├── PropertyDetail/ # Individual property page
│   ├── About/          # About us page
│   └── Contact/        # Contact page
├── styles/             # Global styles and variables
│   ├── globals.css     # Global CSS styles
│   └── variables.css   # CSS custom properties
├── data/               # Mock data and constants
│   └── mockData.js     # Sample property and team data
├── App.js              # Main App component with routing
└── index.js            # Application entry point
```

## 🎨 Styling

The website uses a custom CSS system with:

- **CSS Custom Properties**: Centralized design tokens for colors, spacing, typography
- **Responsive Grid**: Flexible layouts that adapt to different screen sizes
- **Component-based CSS**: Each component has its own stylesheet
- **Utility Classes**: Common utility classes for spacing, typography, and layout

### Design System

- **Colors**: Professional blue and red color scheme
- **Typography**: Modern font stack with clear hierarchy
- **Spacing**: Consistent spacing scale using CSS custom properties
- **Shadows**: Subtle shadows for depth and visual interest
- **Border Radius**: Consistent rounded corners throughout

## 📱 Responsive Design

The website is fully responsive with breakpoints for:

- **Mobile**: 480px and below
- **Tablet**: 768px and below
- **Desktop**: 992px and above
- **Large Desktop**: 1200px and above

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (use with caution)

## 📄 Pages

### Home Page
- Hero section with search functionality
- Services overview
- Featured properties
- Why choose us section
- Client testimonials
- Call-to-action section

### Properties Page
- Property listings with search and filtering
- Sort functionality (price, bedrooms, area)
- Responsive property grid
- Property status indicators (For Sale/For Rent)

### Property Detail Page
- High-resolution image gallery with lightbox
- Detailed property information and stats
- Feature list and amenities
- Contact form for inquiries
- Related properties suggestions

### About Page
- Company story and values
- Team member profiles
- Services overview
- Company statistics

### Contact Page
- Contact form
- Office information and hours
- Team contact details
- Map integration placeholder
- Emergency contact information

## 💾 Data Management

Currently uses mock data from `src/data/mockData.js`. In a production environment, this would be replaced with:

- **REST API integration** for property data
- **Content Management System (CMS)** for content
- **Database integration** for dynamic content
- **Authentication system** for user management

## 🌐 Deployment

### Production Build

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deployment Options

- **Netlify**: Connect your Git repository for automatic deployments
- **Vercel**: Deploy with zero configuration
- **AWS S3 + CloudFront**: Static hosting with CDN
- **GitHub Pages**: Free hosting for public repositories

### Environment Variables

For production deployment, you may need to configure:

- `REACT_APP_API_URL`: Backend API URL
- `REACT_APP_GOOGLE_MAPS_API_KEY`: Google Maps integration
- `REACT_APP_CONTACT_EMAIL`: Contact form endpoint

## 🔍 SEO Optimization

The website includes:

- **Semantic HTML**: Proper heading hierarchy and semantic elements
- **Meta Tags**: Description, keywords, and Open Graph tags
- **Alt Text**: All images include descriptive alt text
- **Clean URLs**: Readable URL structure for properties
- **Performance**: Optimized images and efficient CSS

## 🚧 Future Enhancements

Potential improvements for a production environment:

- **Backend Integration**: Connect to a real estate MLS system
- **User Authentication**: Client login and saved searches
- **Advanced Search**: Map-based property search
- **Virtual Tours**: 360° property tours integration
- **Mortgage Calculator**: Financing tools
- **Blog Section**: Real estate news and market insights
- **Multi-language Support**: Internationalization
- **Analytics**: Google Analytics and conversion tracking

## 📞 Support

For questions or support regarding this website:

- Email: info@agorarealestate.com
- Phone: (555) 123-4567
- Office: 123 Main Street, City Center, State 12345

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

Built with ❤️ using React.js