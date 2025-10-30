# ConnectHub - Mini LinkedIn-style Frontend

A clean and modern React frontend for a mini LinkedIn-style web application built with Vite, React Router, and Tailwind CSS.

## ✨ Features

- **Authentication System**
  - Login page with email and password
  - Signup page with name, email, and password validation
  - JWT token-based authentication
  - Automatic redirect to feed after successful login/signup

- **Responsive Navigation**
  - Clean navbar with ConnectHub branding
  - User name display and logout functionality
  - Mobile-responsive design

- **Social Feed**
  - Create new posts with text content
  - Display posts in reverse chronological order
  - Post cards showing user info, content, and timestamp
  - Like and comment buttons (UI ready for future functionality)

- **Modern UI/UX**
  - Tailwind CSS for styling
  - Clean card-based design
  - Loading spinners and toast notifications
  - Smooth hover effects and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.16.0 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component
│   └── PostCard.jsx        # Individual post display component
├── pages/
│   ├── Login.jsx          # Login page
│   ├── Signup.jsx         # Signup page
│   └── Feed.jsx           # Main feed page
├── api/
│   ├── auth.js            # Authentication API calls
│   └── posts.js           # Posts API calls
├── App.jsx                # Main app component with routing
└── main.jsx              # Application entry point
```

## 🔧 API Integration

The frontend is configured to connect with a Node.js + MongoDB backend with the following endpoints:

- `POST /api/signup` - User registration
- `POST /api/login` - User authentication
- `GET /api/posts` - Fetch all posts
- `POST /api/posts` - Create new post

### Backend Requirements

Make sure your backend server is running on `http://localhost:5000` and includes:

1. CORS configuration to allow requests from `http://localhost:5173`
2. JWT token generation and validation
3. User authentication middleware
4. Posts CRUD operations

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Responsive design** that works on all screen sizes
- **Modern UI components** with shadows, rounded corners, and hover effects
- **Consistent color scheme** using blue primary colors

## 🔐 Authentication Flow

1. User visits the app → redirected to `/login` if not authenticated
2. User can sign up or log in
3. Upon successful authentication, JWT token is stored in localStorage
4. User is redirected to `/feed` page
5. Token is automatically included in API requests
6. If token expires, user is redirected back to login

## 🚀 Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications

## 📝 Notes

- The app assumes your backend API is running on `http://localhost:5000`
- JWT tokens are stored in localStorage for persistence
- All API calls include proper error handling and user feedback
- The UI is fully responsive and works on mobile devices
- Like and comment functionality is UI-ready but requires backend implementation