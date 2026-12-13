# Birat Parajuli's Portfolio Website

A modern, responsive portfolio website built with React, Express, and MongoDB showcasing professional experience, technical skills, and projects.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient designs and smooth animations using CSS
- **Interactive Components**: Smooth scrolling navigation and form submission
- **Full-Stack**: React frontend with Express backend and MongoDB database
- **Contact Form**: Functional contact form with backend validation
- **Skills Showcase**: Organized display of technical and soft skills
- **Experience Timeline**: Professional experience displayed in an interactive timeline
- **Project Showcase**: Featured projects with technologies and descriptions

## Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **CSS 3** - Styling with custom animations
- **Fetch API** - HTTP client for backend communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing

## Project Structure

```
portfolio-website/
├── frontend/                    # React application
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Navbar.jsx       # Navigation bar
│   │   │   ├── Hero.jsx         # Hero section
│   │   │   ├── About.jsx        # About section
│   │   │   ├── Skills.jsx       # Skills display
│   │   │   ├── Experience.jsx   # Experience timeline
│   │   │   ├── Projects.jsx     # Projects showcase
│   │   │   ├── Contact.jsx      # Contact form
│   │   │   └── Footer.jsx       # Footer
│   │   ├── services/
│   │   │   └── api.js          # API client
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind CSS config
│   ├── postcss.config.js       # PostCSS config
│   ├── package.json
│   └── index.html
│
├── backend/                     # Express application
│   ├── routes/
│   │   ├── projects.js         # Projects endpoints
│   │   ├── skills.js           # Skills endpoints
│   │   └── contact.js          # Contact form endpoint
│   ├── models/
│   │   ├── Project.js          # Project schema
│   │   └── Contact.js          # Contact schema
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── server.js               # Express server
│   ├── .env                    # Environment variables
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173`

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
```

4. Start development server:
```bash
npm run dev
```
The backend will be running at `http://localhost:5000`

### MongoDB Setup

#### Option 1: Local MongoDB
Make sure MongoDB is installed and running:
```bash
mongod
```

#### Option 2: MongoDB Atlas
1. Create a cluster at mongodb.com
2. Get your connection string
3. Update `MONGODB_URI` in backend `.env` with your connection string

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills
- `GET /api/skills` - Get all skills

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact messages
- `DELETE /api/contact/:id` - Delete contact message

### Health Check
- `GET /api/health` - Check backend status

## Running Both Frontend and Backend

### Option 1: Separate Terminals
Terminal 1:
```bash
cd frontend
npm run dev
```

Terminal 2:
```bash
cd backend
npm run dev
```

### Option 2: Concurrently (optional)
You can use `concurrently` package to run both simultaneously.

## Building for Production

### Frontend Build
```bash
cd frontend
npm run build
```
Output will be in `frontend/dist/`

### Backend Production
The backend can be deployed as-is. Ensure environment variables are set:
```
MONGODB_URI=<your-production-mongodb-uri>
PORT=5000
NODE_ENV=production
```

## Deployment

### Frontend Deployment (Vercel)
1. Push your code to GitHub
2. Go to vercel.com and connect your repo
3. Set environment variables
4. Deploy

### Backend Deployment (Render or Railway)
1. Connect your GitHub repo
2. Set environment variables
3. Deploy

## Customization

### Update Personal Information
Edit the components to add your information:
- Hero section: `frontend/src/components/Hero.jsx`
- About section: `frontend/src/components/About.jsx`
- Contact: Update email in `frontend/src/components/Contact.jsx` and `Footer.jsx`

### Modify Colors
Colors are defined in CSS files. Update gradient colors in:
- `frontend/src/components/Navbar.css`
- `frontend/src/components/Hero.css`
- `frontend/src/components/Contact.css`

### Add Statistics or Analytics
You can add analytics by:
1. Integrating Google Analytics
2. Adding tracking events in components
3. Creating analytics endpoint in backend

## Performance Optimization

### Frontend
- Images are optimized through Vite
- CSS is minified in production build
- React DevTools extension recommended for development

### Backend
- Database queries can be optimized with indexes
- Consider caching frequently accessed data
- Add rate limiting for production

## Troubleshooting

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled in backend
- Verify `VITE_API_URL` in frontend `.env`

### MongoDB Connection Error
- Verify MongoDB is running
- Check `MONGODB_URI` connection string
- Ensure database credentials are correct

### Port Already in Use
Change the port in `.env` or use:
```bash
# Find process on port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

## License

This portfolio website is open source and available under the MIT License.

## Contact

For questions or improvements, reach out to Birat Parajuli at biratparajuli43@gmail.com
