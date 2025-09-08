<div align="center">

# Football Field Booking System

A modern, responsive web application for booking a football field in my hometown. Built with React and Tailwind CSS, this MVP allows clients to reserve time slots and admins to manage bookings, designed for a pitch to the town board. Features a dark-themed, creative client interface and a professional admin dashboard.

![React](https://img.shields.io/badge/React-blue?logo=react&style=flat)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&style=flat)
![Vite](https://img.shields.io/badge/Vite-purple?logo=vite&style=flat)

</div>

## 🏟️ Features

### Client Features

- **Interactive Calendar**: Select dates using an intuitive calendar interface
- **Time Slot Selection**: Choose from available hourly slots (8 AM - 10 PM)
- **Multi-Date Booking**: Book multiple time slots across different dates
- **Real-time Pricing**: See cost calculations as you select slots ($30/hour)
- **Booking Summary**: Review all selected appointments before booking
- **Dark/Light Theme**: Toggle between themes for better user experience
- **Responsive Design**: Works seamlessly on mobile and desktop

### Admin Features

- **Dashboard Overview**: Comprehensive view of all bookings
- **Tournament Management**: Reserve slots for tournaments
- **Booking Management**: View, edit, and delete bookings
- **Revenue Analytics**: Track income with interactive charts
- **Secure Login**: Protected admin interface

## 🚀 Tech Stack

- **Frontend**: React 19.1.1
- **Routing**: React Router DOM 7.8.2
- **Styling**: Tailwind CSS 4.1.13
- **Icons**: Lucide React
- **Build Tool**: Vite 7.1.2
- **Package Manager**: npm

## 🛠️ Installation Guide

Follow these steps to set up the project locally:

1. **Clone the Repository**:

   ```
   https://github.com/georgie5/field-booking-app.git
   ```

2. **Navigate to the Project Directory**:

   ```
   cd field-booking-app
   ```

3. **Install Dependencies**:

```
   npm install
```

4. **Start Development Server**:

```
   npm start dev
```

## 📱 Usage

### For Clients

1. Visit the homepage (/).
2. Select your preferred date from the calendar
3. Choose available time slots
4. Review your booking summary
5. Click "Book Now" to complete reservation

### For Admins

1. Navigate to /admindashboard
2. Login with admin credentials
3. Manage bookings and view analytics
4. Reserve slots for tournaments

## Path Aliases

- @ -> src
- @components -> src/components

## 🎯 Current Features Status

✅ Completed

- Client booking interface
- Calendar date selection
- Time slot picker with multi-selection
- Booking summary with cost calculation
- Dark/Light theme toggle
- Responsive design
- Multi-date booking support

🚧 In Progress

- Admin dashboard
- Booking management system

📋 Planned

- Backend API integration
- Payment processing
- Email notifications
- User authentication system
- Booking history and management

## 👥 Contributing

Contributions are welcome! To contribute:

1. Fork the repository.

2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Commit your changes:
   ```bash
   git commit -m "Add your feature"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/your-feature
   ```
5. Open a Pull Request.

6. Ensure you follow the code style (ESLint, Prettier) and add tests for new features.
