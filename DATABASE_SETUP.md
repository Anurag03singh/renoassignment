# Database Setup Instructions

## Prerequisites

1. **MySQL Server**: Install MySQL Server on your system
   - Windows: Download from [MySQL Official Website](https://dev.mysql.com/downloads/mysql/)
   - macOS: `brew install mysql`
   - Linux: `sudo apt-get install mysql-server`

2. **Node.js**: Make sure Node.js is installed (version 16 or higher)

## Setup Steps

### 1. Start MySQL Server

Make sure your MySQL server is running:

```bash
# Windows (if installed as service)
net start mysql

# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

### 2. Configure Database Connection

Edit the `server/.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=school_management
PORT=5000
```

**Note**: Replace `your_mysql_password` with your actual MySQL root password.

### 3. Install Server Dependencies

```bash
cd server
npm install
```

### 4. Install Frontend Dependencies (if not already done)

```bash
# From project root
npm install
```

### 5. Start the Backend Server

```bash
cd server
npm run dev
```

The server will:
- Automatically create the `school_management` database if it doesn't exist
- Create the `schools` table with the required schema
- Create the `schoolImages` folder for image storage
- Start listening on http://localhost:5000

### 6. Start the Frontend Development Server

In a new terminal, from the project root:

```bash
npm run dev
```

The frontend will start on http://localhost:5173

## Database Schema

The `schools` table will be created automatically with this structure:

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

## API Endpoints

- `GET /api/schools` - Get all schools
- `GET /api/schools/:id` - Get school by ID
- `POST /api/schools` - Create new school (with image upload)
- `PUT /api/schools/:id` - Update school (with image upload)
- `DELETE /api/schools/:id` - Delete school
- `GET /api/health` - Health check

## Image Storage

- Images are stored in `server/schoolImages/` folder
- Supported formats: JPEG, JPG, PNG, GIF, WEBP
- Maximum file size: 5MB
- Images are accessible via `http://localhost:5000/images/filename`

## Troubleshooting

### MySQL Connection Issues

1. **Access Denied Error**: Check your MySQL username and password in `.env`
2. **Connection Refused**: Make sure MySQL server is running
3. **Database Creation Failed**: Ensure your MySQL user has CREATE privileges

### Port Conflicts

If port 5000 is already in use, change the `PORT` in `server/.env` and update the API base URL in `src/services/api.ts`

### Image Upload Issues

1. Check that the `server/schoolImages` folder exists and is writable
2. Verify file size is under 5MB
3. Ensure file format is supported (JPEG, JPG, PNG, GIF, WEBP)

## Testing the Setup

1. Visit http://localhost:5173
2. Go to "Add School" page
3. Fill out the form with test data and upload an image
4. Submit the form - you should see a success message
5. Go back to "View Schools" to see your added school
6. Check the MySQL database to verify data was saved
7. Check `server/schoolImages/` folder to verify image was saved