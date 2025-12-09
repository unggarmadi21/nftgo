# 📖 About & Contact Pages - Complete Documentation

## Overview

Two new full-featured pages have been added to the NFTGo platform:

### 1. **About Page** (`/src/components/About.tsx`)
A comprehensive company profile showcasing:
- Mission statement with vision
- Key differentiators with emoji-based features
- Company journey with statistics
- Team member profiles with photos
- Call-to-action section

### 2. **Contact Page** (`/src/components/Contact.tsx`)
A fully functional contact system with:
- Contact information (address, email, phone, hours)
- Social media links
- Interactive contact form with form validation
- Success message feedback
- FAQ section

---

## Component Details

### About.tsx

**Key Features:**
- Hero section with animated gradient title
- Multi-section layout with alternating image/text
- 4 key differentiators listed with icons
- Team member grid (4 team members) with:
  - Profile photos (from Unsplash)
  - Name, role, and bio
  - Hover animations
- Statistics showcase (15K+ creators, 50K+ collections, etc.)
- Responsive design with mobile optimization

**Data Structure:**
```typescript
interface Team {
  name: string
  role: string
  bio: string
  image: string
}
```

**Styling Features:**
- Gradient backgrounds
- Card hover effects with transform animations
- Responsive grid layouts
- CSS animations (fadeInDown, fadeInUp)

---

### Contact.tsx

**Key Features:**

**1. Contact Information Section:**
- Address with icon
- Email (2 addresses: hello@, support@)
- Phone number with tel: link
- Business hours (UTC timezone)
- Social media icons (Twitter, Discord, Instagram, LinkedIn)

**2. Contact Form:**
- Full name input
- Email input with validation
- Subject line
- Message textarea
- Submit button with gradient
- Success message after submission

**3. Form State Management:**
- React hooks for form data
- Auto-reset after 3 seconds on success
- Success message display with animation

**4. FAQ Section:**
- 4 common questions with answers
- Grid layout responsive design
- Hover effects

**Data Structure:**
```typescript
interface FormData {
  name: string
  email: string
  subject: string
  message: string
}
```

---

## Styling Files

### About.css (`/src/styles/About.css`)
- About page specific styles
- **Key Classes:**
  - `.about` - Main container
  - `.about-hero` - Header section
  - `.about-section` - Content sections with reverse layout support
  - `.team-grid` - Team members display
  - `.team-member` - Individual team card
  - `.stats-grid` - Statistics display
  - `.about-cta` - Call-to-action section

### Contact.css (`/src/styles/Contact.css`)
- Contact page specific styles
- **Key Classes:**
  - `.contact` - Main container
  - `.contact-form` - Form wrapper
  - `.form-group` - Form input groups
  - `.info-item` - Contact info blocks
  - `.social-icons` - Social media link grid
  - `.success-message` - Success state display
  - `.faq-grid` - FAQ section

---

## Navigation Integration

### Updated Navigation.tsx

**New Props:**
```typescript
interface NavigationProps {
  currentPage: 'home' | 'about' | 'contact'
  setCurrentPage: (page: 'home' | 'about' | 'contact') => void
}
```

**Features:**
- Active link highlighting
- Page navigation without page reload
- Mobile menu handling
- Logo click returns to home

### Updated App.tsx

**Page Routing:**
```typescript
const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home')

// Conditional rendering based on currentPage
{currentPage === 'home' && <Hero />}
{currentPage === 'about' && <About />}
{currentPage === 'contact' && <Contact />}
```

---

## Features Checklist

### About Page
- ✅ Hero section with gradient title
- ✅ Mission statement
- ✅ Why choose us (5 features with icons)
- ✅ Company journey text
- ✅ Statistics grid (4 stats)
- ✅ Team member profiles (4 members)
- ✅ Call-to-action buttons
- ✅ Responsive design
- ✅ Animations (fadeIn, hover effects)

### Contact Page
- ✅ Contact header
- ✅ Contact information section
  - ✅ Address
  - ✅ Email links
  - ✅ Phone link
  - ✅ Business hours
  - ✅ Social media icons
- ✅ Interactive contact form
  - ✅ Full name input
  - ✅ Email input
  - ✅ Subject input
  - ✅ Message textarea
  - ✅ Submit button
  - ✅ Form validation
- ✅ Success message display
- ✅ Auto-reset form after submission
- ✅ FAQ section (4 items)
- ✅ Responsive design
- ✅ Animations

### Navigation
- ✅ Link to About page
- ✅ Link to Contact page
- ✅ Active state styling
- ✅ Page state management

---

## Responsive Design

Both pages are fully responsive:

**Desktop (1200px+):**
- 2-column layouts where applicable
- Full team grid (4 columns)
- Full FAQ grid (4 columns)

**Tablet (768px - 1199px):**
- Adapted grid layouts
- 2-column grids convert to single
- Touch-friendly inputs

**Mobile (<768px):**
- Single column layouts
- Full width inputs and buttons
- Optimized spacing
- Stacked social icons
- Mobile-first navigation

---

## Technical Stack

- **React 19.2.0** - UI library with hooks
- **TypeScript 5.9.3** - Type safety
- **CSS3** - Styling with variables and animations
- **Unsplash API** - Profile and team images
- **HTML5 Forms** - Form inputs and validation

---

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (with vendor prefixes)
- Mobile browsers: ✅ Full support

---

## Development Instructions

### Running Development Server
```bash
npm run dev
```
Visit `http://localhost:5173/` and click About/Contact in navigation.

### Building for Production
```bash
npm run build
```

### Code Quality
```bash
npm run lint
```

---

## Dev Credit

**Developer:** MadiSite  
**Date:** December 2025  
**Project:** NFTGo - Professional NFT Marketplace Platform

---

## Future Enhancements

Potential improvements for future versions:
- [ ] Backend integration for contact form submission
- [ ] Email notifications for contact submissions
- [ ] Blog section for news and updates
- [ ] Team member modal with full bios
- [ ] Contact form field validation UI
- [ ] Testimonials section
- [ ] Case studies
- [ ] Partnership information

---

## Files Created/Modified

### New Files:
- ✅ `/src/components/About.tsx` - About page component
- ✅ `/src/components/Contact.tsx` - Contact page component
- ✅ `/src/styles/About.css` - About page styles
- ✅ `/src/styles/Contact.css` - Contact page styles

### Modified Files:
- ✅ `/src/App.tsx` - Added page routing and state management
- ✅ `/src/components/Navigation.tsx` - Added page navigation props and handlers
- ✅ `/src/styles/Navigation.css` - Added active link styling

---

## Support & Contact

For questions or support:
- Email: support@nftgo.com
- Visit the Contact page in the app
- Check the FAQ section
