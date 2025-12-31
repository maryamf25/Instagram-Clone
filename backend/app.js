require('dotenv').config();

const connectDB = require('./config/connectDB');
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const app = express();
connectDB();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const postRoutes = require('./routes/post');
const notificationRoutes = require('./routes/notification')
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true
}));
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// routes
app.use('/api/auth',authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/post', postRoutes);
app.use('/api/notification', postRoutes);

app.listen(process.env.PORT, () => {
  console.log('server is running on port', process.env.PORT);
});
