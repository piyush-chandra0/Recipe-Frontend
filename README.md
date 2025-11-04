A few screenshots of running app is included in src/app/assets.
Thank you!!








# Recipe Search Application

A modern, responsive Angular web application for searching and browsing recipes with an intuitive interface and rich functionality.

## 🚀 Project Overview

This Recipe Search application provides users with a comprehensive platform to discover, search, and view detailed recipe information. Built with Angular 19 and featuring a warm, inviting design theme with dark mode search components.

## ✨ Features Implemented

### 🔍 Search Functionality
- **Real-time Search Dropdown**: Intelligent search suggestions appear after typing 3+ characters
- **Debounced Search**: Optimized API calls with 300ms delay to prevent excessive requests
- **Search Autocomplete**: Dropdown displays recipe previews with ID, name, cuisine, and cook time
- **No Results Handling**: Friendly "no recipes found" message with helpful suggestions
- **Search Clearing**: Easy-to-use clear button and search reset functionality

### 🎨 User Interface & Design
- **Warm Mode Theme**: Cozy, inviting color scheme with chocolate, orange, and brown tones
- **Dark Mode Search**: Modern dark-themed search bar and dropdown for visual contrast
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects, transitions, and loading animations
- **Accessibility Features**: Keyboard navigation support and proper ARIA labels

### 📱 Recipe Display
- **Recipe Cards**: Beautiful grid layout with recipe images, ratings, and quick info
- **Recipe Details Page**: Comprehensive view with:
  - Hero image and gradient background
  - Quick info cards (prep time, servings, difficulty, calories)
  - Star ratings display
  - Detailed ingredients list with icons
  - Step-by-step instructions with numbered formatting
  - Recipe tags and meal type categorization
- **Clickable Navigation**: Recipe cards navigate to detailed view on click or keyboard interaction

### 🔧 Advanced Features
- **Error Handling with Humor**: Friendly, joke-filled error messages for failed API calls
- **Loading States**: Professional loading spinners and indicators
- **Filtering & Sorting**: 
  - Sort recipes by cook time (shortest/longest first)
  - Filter recipes by tags
  - Clear filters functionality
- **Recipe Counter**: Display of total recipes found
- **Reactive Programming**: RxJS observables for efficient data management

### 🏗️ Technical Implementation
- **Component Architecture**: Modular, reusable components
- **Service Layer**: Centralized API communication with error handling
- **Routing**: Angular Router for navigation between views
- **TypeScript Models**: Strong typing for recipe data structures
- **CSS Custom Properties**: Theme-based styling with CSS variables
- **Lazy Loading Ready**: Prepared for route-based lazy loading implementation

## 🛠️ How to Run the Project

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager
- Angular CLI (optional, for development)

### Installation & Setup

1. **Navigate to project directory**
   ```bash
   cd c:\Users\jchand43\LnD\Frontend\RecipeSearch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

The application will automatically reload when you make changes to the source files.

### Building for Production

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── recipe-search/       # Search bar with dropdown
│   │   ├── recipe-list/         # Recipe grid and filtering
│   │   ├── recipe-card/         # Individual recipe cards
│   │   └── recipe-details/      # Detailed recipe view
│   ├── services/
│   │   └── recipe.service.ts    # API communication
│   ├── models/
│   │   └── recipe.model.ts      # TypeScript interfaces
│   └── environments/           # Environment configurations
├── styles.css                  # Global styles and themes
└── assets/                     # Static assets
```

## 🌐 API Integration

Currently configured to work with DummyJSON Recipe API. The service layer is designed to easily switch to a local Spring Boot backend by simply changing the API URL in the service file.

### Switching to Local Backend
To use with a local Spring Boot API, update `recipe.service.ts`:
```typescript
private apiUrl = 'http://localhost:8080/api/recipes';
```

## 🎨 Theme System

### Warm Mode Colors
- **Primary**: Chocolate/Orange tones (#d2691e)
- **Secondary**: Peru/Brown shades (#cd853f)
- **Accent**: Tomato/Salmon colors (#ff6347)
- **Background**: Old Lace/Wheat (#fdf5e6)

### Dark Mode (Search Components)
- **Background**: Dark grays (#1a1a1a)
- **Primary**: Light blue (#4fc3f7)
- **Accent**: Light green (#81c784)
- **Text**: Light grays (#e0e0e0)

## 🚀 Future Enhancement Opportunities

- **Lazy Loading**: Route-based component lazy loading
- **Image Lazy Loading**: Progressive image loading for better performance
- **Pagination**: Load recipes in batches for large datasets
- **User Favorites**: Save and manage favorite recipes
- **Recipe Categories**: Enhanced filtering by cuisine type
- **Nutritional Information**: Detailed nutrition facts display
- **Recipe Sharing**: Social media integration
- **User Reviews**: Community feedback system

## 🧪 Testing

Run unit tests:
```bash
npm test
```

Run end-to-end tests:
```bash
ng e2e
```

## 📋 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This project follows Angular best practices and coding standards. When contributing:
1. Follow the existing code style
2. Write unit tests for new features
3. Update documentation as needed
4. Test on multiple browsers and devices

## 📄 License

This project is part of a learning and development initiative.

---

Built with ❤️ using Angular 19, TypeScript, and modern web technologies.
