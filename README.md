# EduMentor – Faculty Induction Portal for VIT Chennai

A comprehensive web application for faculty induction at VIT Chennai, built with vanilla HTML, CSS, JavaScript, and Firebase backend.

## 🚀 Features
npm install -g firebase-tools
### Core Functionality
- **User Authentication**: Email/password registration and login
- **Module Management**: Six structured FIP modules with progress tracking
- **Dashboard**: Personalized progress overview with charts and achievements
- **Reflection System**: Faculty can add reflections for completed modules
- **Contact System**: Support contact form with message management
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Firebase Integration
- **Authentication**: Email/password sign-up and sign-in
- **Firestore Database**: Real-time data storage and retrieval
- **Security Rules**: Proper data access control
- **Hosting**: Production-ready deployment platform

## 🏗️ Architecture

### Frontend
- **HTML**: Semantic, accessible markup
- **CSS**: Modern, responsive design with CSS Grid and Flexbox
- **JavaScript**: Modular ES6+ code with class-based architecture
- **Chart.js**: Progress visualization
- **Font Awesome**: Icons and visual elements

### Backend (Firebase)
- **Authentication**: User registration and login
- **Firestore**: NoSQL document database
- **Hosting**: Static site hosting with SPA routing
- **Security Rules**: Data access control

## 📁 Project Structure

```
public/
├── css/
│   └── style.css              # Main stylesheet with responsive design
├── js/
│   ├── firebase-config.js     # Firebase configuration and mock setup
│   ├── auth.js               # Authentication management
│   ├── modules.js            # Module management and progress tracking
│   ├── dashboard.js          # Dashboard functionality and charts
│   ├── contact.js            # Contact form handling
│   └── main.js               # Main app functionality and utilities
├── index.html                # Home page
├── about.html                # About page
├── modules.html              # FIP modules listing
├── dashboard.html            # User dashboard (protected)
├── resources.html            # Faculty resources
├── contact.html              # Contact support
├── login.html                # User login
└── register.html             # User registration

firebase.json                 # Firebase configuration
firestore.rules               # Database security rules
firestore.indexes.json        # Database indexes
README.md                     # This file
```

## 🗄️ Database Schema

### Collections

#### `users`
```javascript
{
  name: string,           // Faculty member's full name
  email: string,          // Email address
  modulesCompleted: [],   // Array of completed module IDs
  reflections: [],        // Array of reflection IDs (deprecated, use reflections collection)
  createdAt: timestamp    // Account creation date
}
```

#### `fip_modules`
```javascript
{
  title: string,          // Module title
  description: string,    // Module description
  order: number          // Display order (1-6)
}
```

#### `reflections`
```javascript
{
  facultyId: string,      // User ID who created the reflection
  moduleId: string,       // Associated module ID
  text: string,          // Reflection content
  timestamp: string      // Creation timestamp
}
```

#### `contact_messages`
```javascript
{
  name: string,          // Sender's name
  email: string,         // Sender's email
  subject: string,       // Message subject
  message: string,       // Message content
  timestamp: string,     // Submission timestamp
  status: string         // Message status (new, read, resolved)
}
```

## 🎨 Design System

### Colors
- **Primary**: #1e3a8a (Navy Blue)
- **Secondary**: #3b82f6 (Blue)
- **Accent**: #f97316 (Orange)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Yellow)
- **Error**: #ef4444 (Red)
- **Neutrals**: #f1f5f9 to #0f172a (Gray scale)

### Typography
- **Font Family**: 'Segoe UI', system fonts
- **Font Weights**: 400, 500, 600, 700, 800
- **Line Heights**: 1.2 (headings), 1.5 (body), 1.6 (content)

### Spacing System
- Based on 8px grid system
- Variables: --spacing-xs (0.25rem) to --spacing-2xl (3rem)

### Components
- Consistent button styles with hover states
- Form inputs with validation states
- Cards with shadows and hover effects
- Modal dialogs with backdrop blur
- Loading states and animations

## 🚀 Getting Started

### Prerequisites
- Firebase project with Authentication, Firestore, and Hosting enabled
- Node.js (for Firebase CLI)

### Setup Instructions

1. **Clone the repository** (or create the files as shown above)

2. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

3. **Initialize Firebase in your project**
   ```bash
   firebase init
   ```
   - Select Firestore and Hosting
   - Choose existing project or create new one
   - Accept default Firestore rules and indexes files
   - Set public directory to `public`
   - Configure as single-page app: Yes

4. **Update Firebase Configuration**
   - Go to Firebase Console → Project Settings → General
   - Copy your Firebase config object
   - Replace the placeholder config in `public/js/firebase-config.js`

5. **Enable Authentication**
   - Go to Firebase Console → Authentication → Sign-in method
   - Enable Email/Password authentication
   - Disable email verification for testing (optional)

6. **Set up Firestore**
   - Go to Firebase Console → Firestore Database
   - Create database in production mode
   - Deploy security rules: `firebase deploy --only firestore:rules`

7. **Pre-load Sample Data**
   - Use Firebase Console to manually add the 6 FIP modules:
   ```javascript
   // Collection: fip_modules
   // Documents:
   {
     title: "Orientation & VIT Culture",
     description: "Introduction to VIT Chennai's culture, history, and values",
     order: 1
   },
   {
     title: "Academic Regulations & Policies",
     description: "Understanding academic framework and institutional policies",
     order: 2
   },
   // ... add remaining modules
   ```

8. **Deploy to Firebase Hosting**
   ```bash
   firebase deploy --only hosting,firestore
   ```

## 💡 Key Features Explained

### Authentication Flow
1. User registers with name, email, and password
2. Firebase creates user account
3. User profile document created in Firestore
4. Automatic redirect to dashboard after login

### Module Progress Tracking
1. Modules loaded from Firestore, ordered by sequence
2. User's completed modules tracked in user profile
3. Visual progress indicators and charts
4. Achievement badges based on completion milestones

### Reflection System
1. Faculty can add reflections for completed modules only
2. Reflections stored as separate documents with user and module references
3. Real-time display on dashboard
4. Chronological ordering with timestamps

### Security Implementation
1. Firestore security rules ensure users only access their own data
2. Authentication required for protected routes
3. Client-side and server-side validation
4. Proper error handling and user feedback

## 🔧 Customization

### Adding New Modules
1. Add module document to `fip_modules` collection
2. Set appropriate order number
3. Modules will automatically appear in the interface

### Styling Modifications
- Edit CSS variables in `:root` selector for global changes
- Modify component-specific styles in `style.css`
- Responsive breakpoints at 1024px, 768px, and 480px

### Functionality Extensions
- Add new database collections
- Extend user profile with additional fields
- Implement admin dashboard for content management
- Add email notifications using Firebase Functions

## 📱 Responsive Design

### Breakpoints
- **Desktop**: > 1024px (default)
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

### Mobile Optimizations
- Hamburger menu navigation
- Touch-friendly button sizes (min 48px)
- Optimized form layouts
- Simplified grid layouts
- Readable typography scales

## 🚀 Deployment

### Firebase Hosting Deployment
```bash
# Build and deploy
firebase deploy --only hosting,firestore

# Deploy hosting only (after initial setup)
firebase deploy --only hosting

# Deploy Firestore rules/indexes only
firebase deploy --only firestore
```

### Production Checklist
- [ ] Update Firebase configuration with production keys
- [ ] Test all authentication flows
- [ ] Verify Firestore security rules
- [ ] Test on multiple devices and browsers
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS redirect
- [ ] Configure error pages

## 🔍 Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Module viewing and completion
- [ ] Dashboard progress visualization
- [ ] Reflection creation and display
- [ ] Contact form submission
- [ ] Mobile responsiveness
- [ ] Browser compatibility (Chrome, Firefox, Safari, Edge)

### Security Testing
- [ ] Verify users can't access other users' data
- [ ] Test authentication edge cases
- [ ] Validate form inputs
- [ ] Check CORS settings

## 🐛 Troubleshooting

### Common Issues

**Firebase initialization errors:**
- Check Firebase config object
- Verify project ID and API keys
- Ensure authentication is enabled

**Firestore permission errors:**
- Check security rules
- Verify user authentication state
- Test with Firebase emulator

**Mobile display issues:**
- Test viewport meta tag
- Check CSS media queries
- Validate touch interactions

**Module loading problems:**
- Verify Firestore data structure
- Check network connectivity
- Review browser console for errors

## 🤝 Contributing

### Code Style Guidelines
- Use ES6+ JavaScript features
- Follow consistent naming conventions
- Add comments for complex logic
- Maintain responsive design principles
- Test on multiple browsers

### Pull Request Process
1. Fork the repository
2. Create feature branch
3. Make changes with proper testing
4. Update documentation if needed
5. Submit pull request with detailed description

## 📄 License

This project is created for educational purposes and VIT Chennai's internal use. All rights reserved.

## 🏫 About VIT Chennai

VIT Chennai is a leading technical university in India, known for its innovative teaching methods and industry-focused curriculum. This Faculty Induction Portal is designed to help new faculty members integrate seamlessly into the VIT Chennai academic community.

For more information about VIT Chennai, visit: [https://chennai.vit.ac.in](https://chennai.vit.ac.in)

---

**Developed for VIT Chennai Faculty Development Program**  
**Last Updated**: January 2025