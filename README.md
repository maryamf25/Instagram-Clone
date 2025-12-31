# 📸 Instagram Clone - MERN Stack

A full-featured Instagram clone built with the MERN stack (MongoDB, Express.js, React, Node.js). This project replicates core Instagram functionalities including user authentication, post creation, social interactions, and real-time notifications.

![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-lightgrey)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-success)

---

## 🌟 Features

### 👤 User Management
- **User Authentication**: Secure registration and login with JWT tokens
- **User Profiles**: Customizable profiles with bio, profile picture, and post grid
- **Follow System**: Follow/unfollow users and view followers/following lists
- **User Suggestions**: Discover new users to follow

### 📝 Post Management
- **Create Posts**: Upload images with captions
- **Like Posts**: Interactive like functionality
- **Comment System**: Add and view comments on posts
- **Post Grid**: Beautiful grid layout for profile posts
- **Post Details Modal**: View posts in a detailed modal view
- **Explore Page**: Discover posts from other users

### 🔔 Social Features
- **Notifications**: Real-time notifications for likes, comments, and follows
- **Story Bar**: Instagram-style story display (UI component)
- **Suggestions Sidebar**: Recommended users to follow
- **News Feed**: Personalized feed with posts from followed users

### 🎨 UI/UX
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Clean and intuitive Instagram-like design
- **Navigation Bar**: Easy access to all features
- **Toast Notifications**: User-friendly feedback messages
- **Emoji Picker**: Rich emoji support in comments

---

## 🛠️ Tech Stack

### Frontend
- **React** (v19.1.1) - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Toastify** - Toast notifications
- **React Icons** - Icon library
- **Emoji Picker React** - Emoji support

### Backend
- **Node.js** - Runtime environment
- **Express.js** (v5.1.0) - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Cloudinary** - Image storage and management
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **Validator** - Input validation

---

## 📁 Project Structure

```
insta-clone/
├── backend/
│   ├── app.js                  # Express app configuration
│   ├── package.json
│   ├── config/
│   │   ├── cloudinary.js       # Cloudinary configuration
│   │   └── connectDB.js        # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── postController.js   # Post management
│   │   └── userController.js   # User management
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT verification
│   │   └── multer.js           # File upload handling
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Post.js             # Post schema
│   │   ├── Comment.js          # Comment schema
│   │   └── Notification.js     # Notification schema
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   ├── post.js             # Post routes
│   │   ├── user.js             # User routes
│   │   └── notification.js     # Notification routes
│   └── utils/
│       └── jwtUtils.js         # JWT helper functions
│
├── frontend/
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.js              # Main app component
│       ├── index.js            # Entry point
│       ├── components/
│       │   ├── Navbar.js       # Navigation bar
│       │   ├── Sidebar.js      # Sidebar component
│       │   ├── PostCard.js     # Post display card
│       │   ├── PostGrid.js     # Grid layout for posts
│       │   ├── PostDetailsModal.js # Post detail view
│       │   ├── Comment.js      # Comment component
│       │   ├── StoryBar.js     # Story bar component
│       │   ├── Suggestions.js  # User suggestions
│       │   └── css/            # Component styles
│       ├── context/
│       │   └── authContext.js  # Authentication context
│       ├── pages/
│       │   ├── Home.js         # Home feed
│       │   ├── Login.js        # Login page
│       │   ├── Register.js     # Registration page
│       │   ├── Profile.js      # User profile
│       │   ├── NewPost.js      # Create post page
│       │   ├── Explore.js      # Explore page
│       │   ├── Notifications.js # Notifications page
│       │   └── css/            # Page styles
│       └── assets/             # Images and static assets
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)
- **Cloudinary Account** (for image storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd insta-clone
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=5000

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:3000
```

### Running the Application

1. **Start MongoDB**
   - If using local MongoDB:
     ```bash
     mongod
     ```
   - If using MongoDB Atlas, ensure your connection string is correct in `.env`

2. **Start Backend Server**
   ```bash
   cd backend
   nodemon app.js
   # or
   node app.js
   ```
   Backend will run on `http://localhost:5000`

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000`

4. **Access the Application**
   Open your browser and navigate to `http://localhost:3000`

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user
- `POST /logout` - Logout user
- `GET /verify` - Verify JWT token

### User Routes (`/api/user`)
- `GET /profile/:username` - Get user profile
- `PUT /profile` - Update user profile
- `GET /suggestions` - Get user suggestions
- `POST /follow/:userId` - Follow a user
- `DELETE /follow/:userId` - Unfollow a user
- `GET /:userId/followers` - Get user followers
- `GET /:userId/following` - Get user following

### Post Routes (`/api/post`)
- `POST /create` - Create a new post
- `GET /feed` - Get personalized feed
- `GET /user/:userId` - Get user's posts
- `GET /:postId` - Get single post
- `POST /:postId/like` - Like a post
- `DELETE /:postId/like` - Unlike a post
- `POST /:postId/comment` - Add comment to post
- `DELETE /:postId/comment/:commentId` - Delete comment
- `DELETE /:postId` - Delete post

### Notification Routes (`/api/notification`)
- `GET /` - Get user notifications
- `PUT /:notificationId/read` - Mark notification as read
- `DELETE /:notificationId` - Delete notification

---

## 🎨 Key Features Implementation

### Authentication System
- JWT-based authentication with HTTP-only cookies
- Password hashing using bcrypt
- Protected routes with authentication middleware
- Context API for global auth state management

### Image Upload System
- Integration with Cloudinary for image storage
- Multer middleware for handling multipart/form-data
- Image optimization and transformation
- Default profile pictures

### Social Interactions
- Real-time like/unlike functionality
- Nested comment system
- Follow/unfollow with bidirectional relationships
- Notification system for user interactions

### Responsive Design
- Mobile-first approach
- Grid layouts for posts
- Modal dialogs for post details
- Adaptive navigation

---

## 🧪 Testing

Run tests for the frontend:
```bash
cd frontend
npm test
```

---

## 📦 Build for Production

### Frontend Build
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `frontend/build` folder.

### Backend Production
Ensure all environment variables are properly set in your production environment.

---

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation using validator
- **CORS Configuration**: Controlled cross-origin requests
- **HTTP-only Cookies**: Secure token storage
- **Protected Routes**: Middleware-based route protection

---

## 🐛 Common Issues & Solutions

### CORS Errors
- Ensure backend CORS is configured with correct frontend URL
- Check that `withCredentials: true` is set in axios requests

### Image Upload Issues
- Verify Cloudinary credentials in `.env`
- Check file size limits in multer configuration
- Ensure correct multipart/form-data headers

### Database Connection
- Verify MongoDB connection string
- Check MongoDB service is running
- Ensure IP whitelist in MongoDB Atlas (if using cloud)

### Port Conflicts
- Change ports in `.env` (backend) and `package.json` proxy (frontend)
- Kill processes using ports: `npx kill-port 3000 5000`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 Future Enhancements

- [ ] Direct messaging system
- [ ] Stories functionality with 24-hour expiry
- [ ] Video post support
- [ ] Multiple image carousel in posts
- [ ] Advanced search and filtering
- [ ] Hashtag system
- [ ] User verification badges
- [ ] Post sharing functionality
- [ ] Save/bookmark posts
- [ ] Dark mode theme
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] Activity analytics

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Maryam**
- Learning MERN Stack Development
- Building full-stack applications

---

## 🙏 Acknowledgments

- Instagram for UI/UX inspiration
- MERN Stack community for excellent documentation
- Cloudinary for image hosting services
- MongoDB for database solutions

---

## 📞 Support

For support, please open an issue in the repository or contact the development team.

---

**Happy Coding! 🚀**
