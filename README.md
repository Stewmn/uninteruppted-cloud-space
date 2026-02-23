# AutoSetup - Manufacturing Automation Platform

A user-friendly website platform that helps manufacturing companies understand, evaluate, and estimate the cost of automation setup for their facilities.

## Features

### 1. **Homepage (index.html)**
- Clean, professional landing page
- Overview of automation benefits
- Service offerings showcase
- Call-to-action buttons for signup

### 2. **Signup/Registration (signup.html)**
- Comprehensive user registration form
- Collects essential information:
  - Full Name
  - Email Address
  - Phone Number
  - Company Name
  - Industry Type
  - Secure Password with strength indicator
- Client benefits preview
- Form validation and error handling
- Password strength indicator

### 3. **Automation Setup Guide (automation-setup.html)**
- Detailed information about manufacturing automation
- 6 key components of automation:
  - Robotic Systems
  - Conveyor Systems
  - Control Systems
  - Quality Control Systems
  - Software Solutions
  - Infrastructure & Installation
- Cost ranges for each component
- 6-step implementation process
- Expected benefits and improvements
- Links to cost estimator

### 4. **Admin Authentication & Dashboard (admin-login.html, admin-dashboard.html)**
- Two-factor authentication using email OTP
- Authorized admin email: stewartimmanuel2005@gmail.com
- Secure session management
- Client database with search/filter
- Communication tracking (Calls, SMS, Email)
- Call & SMS initiation with client details
- Lead management with status tracking
- Real-time analytics and reporting
- Data export functionality
- Admin settings and session management

## 🎨 HD 4K Graphics & Visuals

The website features **professional HD 4K scalable SVG graphics** that render perfectly at any resolution:

### SVG Graphics Assets

1. **automation-bg-1.svg** - Industrial Equipment Visualization
   - Industrial robotic arm with gripper mechanism
   - Conveyor belt system with motion indicators
   - PLC control panel with real-time status
   - AI Vision system with signal waves
   - Performance metrics (Production, Efficiency, Uptime)

2. **manufacturing-plant.svg** - Factory Floor & Assembly Lines
   - Complete factory building with illuminated windows
   - Smokestack with particle effects
   - Assembly line with automated conveyor systems
   - Quality control inspection station
   - Safety zone with emergency stop button
   - Real-time performance dashboard

3. **equipment-diagram.svg** - Advanced Automation Equipment
   - Pneumatic actuator systems
   - 6-axis robotic arm with joint animation
   - Industrial vision inspection camera
   - Electrical control panel with circuit breakers
   - Data analytics monitoring display
   - IoT sensor network with wireless connectivity

### Graphics Features

✓ **4K Resolution Ready** - Scale perfectly to any resolution (1080p, 1440p, 4K, 5K+)  
✓ **Vector-Based** - No pixelation at any zoom level  
✓ **Lightweight** - Typically <30KB per graphic  
✓ **Responsive** - Auto-adjust to all screen sizes  
✓ **Professional Design** - Industrial-grade visualization  
✓ **Accessibility** - High contrast, readable text  
✓ **Performance** - Optimized for fast loading  

### Where Graphics Are Used

| Page | Location | Graphic | Purpose |
|------|----------|---------|---------|
| Homepage | Hero Section | automation-bg-1.svg | Background with equipment |
| Homepage | About Section | equipment-diagram.svg | Right-side visual enhancement |
| Role Selection | user-type.html | equipment-diagram.svg | Background with equipment |
| Automation Setup | automation-setup.html | manufacturing-plant.svg | Hero section background |
| Cost Estimator | cost-estimator.html | equipment-diagram.svg | Right-side visual |
| Admin Login | admin-login.html | manufacturing-plant.svg | Background visualization |
| Admin Dashboard | admin-dashboard.html | equipment-diagram.svg | Right-side background |
| CTA Sections | All pages | automation-bg-1.svg | Call-to-action backgrounds |

For detailed graphics documentation, see [images/GRAPHICS_README.md](images/GRAPHICS_README.md)

---

## File Structure

```
APP/
├── index.html                     # Homepage
├── user-type.html                # Role selection page
├── signup.html                   # User registration page
├── admin-login.html              # Admin authentication page
├── admin-dashboard.html          # Admin panel dashboard
├── automation-setup.html         # Information about automation
├── cost-estimator.html           # Cost estimation tool
├── styles.css                    # All styling
├── script.js                     # Client functionality
├── admin-auth.js                 # Admin authentication logic
├── admin-dashboard.js            # Admin dashboard functionality
├── images/                       # High-resolution SVG graphics
│   ├── automation-bg-1.svg       # Industrial equipment background (4K scalable)
│   ├── manufacturing-plant.svg   # Factory floor visualization (4K scalable)
│   ├── equipment-diagram.svg     # Equipment diagrams (4K scalable)
│   └── GRAPHICS_README.md        # Graphics documentation
└── README.md                     # This file
```

## How to Use

### 1. Open the Website
- Simply open `index.html` in any modern web browser
- The site is fully responsive and works on desktop, tablet, and mobile devices

### 2. Navigation
- Use the top navigation bar to move between sections
- Click "Sign Up" to create an account
- Click "Learn" to view automation information
- Click "Cost Estimator" to calculate setup costs

### 3. User Registration
1. Navigate to signup page
2. Fill in all required fields:
   - Full name (minimum 3 characters)
   - Valid email address
   - Valid phone number (with country code)
   - Company name
   - Industry type
   - Create a secure password (8+ characters with mixed case, numbers, and special characters)
3. Accept terms and conditions
4. Click "Create Account"

### 4. Cost Estimation
1. Open the Cost Estimator page
2. Select your:
   - Industry type (Automotive, Electronics, Food & Beverage, etc.)
   - Company size (Small, Medium, or Large)
   - Annual revenue range
3. Choose automation components you need:
   - Robotic Systems
   - Conveyor Systems
   - Control Systems
   - Quality Control Systems
   - Software Solutions
   - Infrastructure & Installation
4. Enter:
   - Current annual labor cost (helps calculate ROI)
   - Daily production capacity (optional)
   - Your budget range (using the slider)
5. Click "Calculate Estimate"
6. View detailed results:
   - Equipment and installation costs
   - Budget comparison
   - ROI projections
   - Personalized recommendations
7. Download the report as PDF or sign up for a free consultation

## Key Features

### Smart Cost Calculations
- Industry-specific pricing multipliers
- Company size adjustments
- Component combinations
- Installation costs (25% of equipment)

### ROI Projections
- Annual labor savings calculations (40% reduction)
- Payback period in months
- First-year and 3-year ROI estimates
- Cost comparisons against budget

### Form Validation
- Real-time validation feedback
- Password strength indicator
- Email format checking
- Phone number validation
- Error messages for invalid inputs

### Responsive Design
- Works seamlessly on all devices
- Mobile-friendly interface
- Touch-optimized for tablets
- Desktop optimized experience

## Technical Details

### Browser Compatibility
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Technologies Used
- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (no frameworks required)

### Color Scheme
- Primary: #2563eb (Blue)
- Secondary: #10b981 (Green)
- Danger: #ef4444 (Red)
- Dark: #1f2937 (Dark Gray)
- Light: #f3f4f6 (Light Gray)

## Cost Range References

The estimator uses the following cost ranges for automation components:

| Component | Cost Range |
|-----------|------------|
| Robotic Systems | $50,000 - $500,000 per unit |
| Conveyor Systems | $30,000 - $200,000 per system |
| Control Systems | $20,000 - $150,000 |
| Quality Control | $40,000 - $300,000 |
| Software Solutions | $15,000 - $100,000 |
| Infrastructure | $25,000 - $150,000 |

## Industry Multipliers

Different industries have different automation costs:
- Pharmaceutical: 1.5x (highest complexity)
- Chemical: 1.4x
- Automotive: 1.3x
- Large scale: 1.3x
- Electronics: 1.2x
- Metal & Machinery: 1.1x
- Food & Beverage: 1.0x
- Packaging: 1.0x
- Textile: 0.9x

## Expected Benefits After Automation

- **Productivity Increase:** 40-70%
- **Error Reduction:** 50-90%
- **Labor Cost Reduction:** 30-50%
- **Production Time Reduction:** 25-40%
- **Quality Improvement:** 30-60%
- **Break-even Period:** 18-24 months on average

## Customer Support

The website includes:
- 24/7 dedicated customer support contact
- Free consultation offers
- Product demo access
- Expert support team

## Future Enhancements

Potential improvements for the platform:
1. Database integration for user accounts
2. Email verification system
3. Payment processing for premium consultations
4. Live chat support
5. API integration with manufacturing systems
6. Advanced analytics dashboard
7. Multi-language support
8. Video tutorials
9. Case studies section
10. Integration with enterprise systems

## Security Notes

For production use, ensure:
- HTTPS/SSL certificate is installed
- Backend server validates all form inputs
- Password hashing with bcrypt or similar
- CSRF protection
- Rate limiting on forms
- Data encryption in transit and at rest
- GDPR compliance measures

## License

This project is created for AutoSetup Manufacturing Automation Solutions.

## Contact

For questions or inquiries about the platform, please contact our support team through the website.

---

**Version:** 1.0  
**Last Updated:** February 2026  
**Created for:** Manufacturing Businesses & Industries
