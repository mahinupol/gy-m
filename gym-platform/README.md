# 🏋️ Smart Gym Management System (SGMS)

A complete web-based gym management platform built with HTML, CSS, and JavaScript. This system provides comprehensive features for members, trainers, and administrators to manage all aspects of gym operations.

## ✨ Main Features

### 👤 Members
- **Login & Register**: Secure authentication with role-based access
- **Attendance Tracking**: Check-in system with attendance history
- **Progress Monitoring**: View personal fitness goals and achievements
- **Workout Plans**: Access personalized workout routines
- **AI Diet Suggestions**: Get AI-powered meal recommendations based on goals

### 📅 Trainer Scheduling
- **Schedule Management**: Submit and manage availability
- **Workout Assignment**: Create and assign custom workouts to members
- **Member Activity Monitoring**: Track client progress and engagement
- **Session Management**: Manage personal training and group classes

### 💳 Payment & Subscription Administration
- **Automatic Invoicing**: Generate invoices for members
- **Payment Reminders**: Automated reminder system for pending payments
- **Subscription Tracking**: Monitor membership status and expiration
- **Payment Management**: Track paid and pending transactions

### 🤖 Workout & Diet Suggestions
- **AI Recommendations**: Smart suggestions based on member goals
- **Personalized Plans**: Customized workout and diet plans
- **Goal-Based Nutrition**: Meal plans aligned with fitness objectives

### 📊 Dashboard & Analytics
- **Real-time Stats**: Live member engagement and attendance data
- **Revenue Tracking**: Monitor monthly income and payments
- **Member Engagement**: Track active users and participation
- **Payment Status**: Overview of all financial transactions

### 🔒 Security
- **Safe Login**: Secure authentication system
- **Role-Based Access**: Different permissions for Members, Trainers, and Admins
- **Data Encryption**: Member data stored securely (LocalStorage simulation)
- **Session Management**: Secure user sessions

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser!

### Installation

1. **Download/Clone the project**
   ```powershell
   # If you have the files, simply navigate to the folder
   cd gym-platform
   ```

2. **Open in browser**
   - Simply double-click `index.html` or
   - Open it through your browser: File → Open → Select `index.html`

### Usage

1. **Demo Credentials**

   **Member Account:**
   - Email: `member@gym.com`
   - Password: `member123`

   **Trainer Account:**
   - Email: `trainer@gym.com`
   - Password: `trainer123`

   **Admin Account:**
   - Email: `admin@gym.com`
   - Password: `admin123`

2. **Navigate the Platform**
   - Click "Login" button in the navigation bar
   - Select your role (Member/Trainer/Admin)
   - Enter credentials
   - Explore role-specific features

3. **Create New Account**
   - Click "Register" button
   - Fill in your details
   - Select role (Member or Trainer)
   - Login with your new credentials

## 📁 Project Structure

```
gym-platform/
│
├── index.html              # Main HTML file with landing page and modals
│
├── styles/
│   └── main.css           # Complete styling for all components
│
├── scripts/
│   ├── auth.js            # Authentication and user management
│   ├── dashboard.js       # Dashboard loader and router
│   ├── member.js          # Member-specific features
│   ├── trainer.js         # Trainer-specific features
│   ├── admin.js           # Admin-specific features
│   └── main.js            # General utilities and navigation
│
└── README.md              # This file
```

## 🎨 Features Breakdown

### Member Dashboard
- ✅ Personal stats overview (attendance, membership, progress)
- ✅ Check-in system for daily attendance
- ✅ Progress tracking with visual progress bars
- ✅ Weekly workout plan viewer
- ✅ AI-powered diet suggestions

### Trainer Dashboard
- ✅ Trainer statistics and ratings
- ✅ Schedule creation and management
- ✅ Workout assignment to members
- ✅ Member activity monitoring
- ✅ Client progress tracking

### Admin Dashboard
- ✅ Real-time platform statistics
- ✅ Complete member management
- ✅ Invoice generation system
- ✅ Payment tracking and reminders
- ✅ Member engagement analytics
- ✅ Security and access control panel

## 💾 Data Storage

This application uses **LocalStorage** to persist data:
- User accounts and profiles
- Attendance records
- Workout assignments
- Payment information
- Schedules and activities

**Note**: Data is stored in your browser. Clearing browser data will reset the application.

## 🎯 Key Functionalities

1. **Role-Based Access Control**
   - Three distinct user roles with different permissions
   - Secure login with role verification

2. **Attendance System**
   - Daily check-in functionality
   - Attendance history tracking
   - Visual attendance statistics

3. **Payment Management**
   - Invoice generation
   - Payment status tracking
   - Automated reminders
   - Subscription management

4. **AI Recommendations**
   - Goal-based workout suggestions
   - Personalized diet plans
   - Progress-based adaptations

5. **Real-time Analytics**
   - Live member statistics
   - Engagement metrics
   - Revenue tracking
   - Activity monitoring

## 🎨 Design Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Clean and professional interface
- **Smooth Animations**: Fade-ins, slide-ins, and transitions
- **Color-Coded Status**: Visual indicators for different states
- **Interactive Elements**: Hover effects and dynamic updates

## 🔧 Customization

### Changing Colors
Edit `styles/main.css` and modify the CSS variables:
```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #004e89;
    --accent-color: #f7931e;
    /* ... */
}
```

### Adding New Features
1. Add new functions in appropriate script files
2. Update the dashboard HTML in dashboard loader functions
3. Add styling in `main.css` if needed

## 🐛 Troubleshooting

**Issue**: Login not working
- **Solution**: Make sure you're using correct demo credentials and selecting the right role

**Issue**: Data not persisting
- **Solution**: Check if browser allows LocalStorage, or check browser console for errors

**Issue**: Page not displaying correctly
- **Solution**: Make sure all CSS and JS files are in correct folders, clear browser cache

## 📱 Browser Compatibility

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🚀 Future Enhancements

Potential features to add:
- Backend integration with Node.js/Express
- Database integration (MongoDB/PostgreSQL)
- Real payment gateway integration
- Email notification system
- Export reports to PDF
- Chart.js for visual analytics
- Real-time chat between trainers and members
- Mobile app version

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer Notes

- Built with vanilla JavaScript (no frameworks)
- No build process required
- Easy to understand and modify
- Well-commented code
- Modular structure

## 🎓 Learning Resources

This project demonstrates:
- HTML5 semantic structure
- CSS3 modern features (Grid, Flexbox, Animations)
- JavaScript ES6+ features
- LocalStorage API
- DOM manipulation
- Event handling
- Form validation
- Responsive design
- Modal implementations

## 📞 Support

For questions or issues:
1. Check the browser console for errors
2. Verify all files are in correct locations
3. Make sure JavaScript is enabled in browser

---

**Made with ❤️ for Smart Gym Management**

*Start your fitness management journey today!* 🏋️‍♂️💪
