# School Management System

A comprehensive full-stack web application designed for managing school information with robust MySQL database integration and efficient image storage capabilities.

## 🚀 Features

- **School Registration**: Comprehensive form with real-time validation for adding new schools
- **School Directory**: Beautiful grid layout for browsing and searching schools
- **Image Management**: Secure file upload and storage system for school photos
- **Database Integration**: Full MySQL database support with proper data relationships
- **Responsive Interface**: Seamless experience across desktop, tablet, and mobile devices
- **Modern Design**: Contemporary glass morphism UI with smooth 3D animations

## 🛠️ Technology Stack

### Frontend Development
- **React 18** with TypeScript for type-safe development
- **Vite** as the build tool for lightning-fast development
- **React Hook Form** with Zod schema validation for robust form handling
- **Tailwind CSS** for utility-first styling and responsive design
- **shadcn/ui** component library for consistent UI elements
- **React Router** for client-side navigation and routing

### Backend Development
- **Node.js** with Express.js framework for server-side logic
- **MySQL2** driver for efficient database operations and connection pooling
- **Multer** middleware for handling multipart file uploads
- **CORS** configuration for secure cross-origin resource sharing

## 📋 Prerequisites

- Node.js (version 16 or higher)
- MySQL Server
- npm or yarn

## 🚀 Getting Started

### 1. Initial Setup

Run the automated setup script to install dependencies and prepare the project:

```bash
npm run setup
```

This command will install all required dependencies and create the necessary directory structure.

### 2. Database Configuration

Create a `.env` file in the `server` directory with your MySQL database credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=school_management
PORT=5000
```

**Important**: Replace `your_mysql_password` with your actual MySQL root password.

### 3. Launch the Application

You have two options for starting the application:

**Option A: Concurrent Development Mode**
```bash
npm run start:all
```
This starts both the frontend and backend servers simultaneously.

**Option B: Separate Terminal Sessions**

Start the backend server:
```bash
npm run server
```

In a new terminal, start the frontend development server:
```bash
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Images: http://localhost:5000/images

## 📁 Project Structure

```
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── services/          # API service layer
│   └── ...
├── server/                # Backend Node.js application
│   ├── controllers/       # Route controllers
│   ├── database/          # Database connection
│   ├── middleware/        # Custom middleware
│   ├── routes/           # API routes
│   ├── schoolImages/     # Uploaded images storage
│   └── server.js         # Main server file
└── ...
```

## 🗄️ Database Schema

The MySQL `schools` table:

```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(15) NOT NULL,
  image TEXT,
  email_id TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/schools` | Get all schools |
| GET | `/api/schools/:id` | Get school by ID |
| POST | `/api/schools` | Create new school |
| PUT | `/api/schools/:id` | Update school |
| DELETE | `/api/schools/:id` | Delete school |
| GET | `/api/health` | Health check |

## 📸 Image Upload

- **Storage**: `server/schoolImages/` folder
- **Formats**: JPEG, JPG, PNG, GIF, WEBP
- **Size Limit**: 5MB
- **Naming**: Automatic with timestamp prefix

## 🎨 UI Features

- **Glass Morphism**: Modern translucent design
- **3D Effects**: Hover animations and transforms
- **Responsive Grid**: Adapts to different screen sizes
- **Form Validation**: Real-time validation with error messages
- **Loading States**: Smooth loading indicators
- **Toast Notifications**: Success and error messages

## 📖 Detailed Setup

For detailed setup instructions, see [DATABASE_SETUP.md](DATABASE_SETUP.md)

## 🔧 Development Scripts

```bash
npm run dev          # Start frontend development server
npm run server       # Start backend server
npm run start:all    # Start both servers concurrently
npm run setup        # Run automated setup
npm run build        # Build for production
npm run lint         # Run ESLint
```

## 🚨 Troubleshooting

### Common Issues

1. **MySQL Connection Error**: Check credentials in `server/.env`
2. **Port Already in Use**: Change PORT in `.env` file
3. **Image Upload Fails**: Check `schoolImages` folder permissions
4. **CORS Errors**: Verify frontend URL in server CORS config

### Getting Help

1. Check the console for error messages
2. Verify MySQL server is running
3. Ensure all dependencies are installed
4. Check file permissions for image uploads

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
