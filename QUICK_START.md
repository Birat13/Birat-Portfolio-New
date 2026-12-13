# Quick Start Guide

## Starting Your Portfolio Website

### Step 1: Install Dependencies (First Time Only)

**Frontend:**
```bash
cd portfolio-website
npm install
```

**Backend:**
```bash
cd ../backend
npm install
```

### Step 2: Start Development Servers

You can run the frontend from the project root after installing its dependencies:
```bash
npm --prefix portfolio-website install  # First time only
npm run dev
```

**Terminal 1 - Frontend:**
```bash
cd portfolio-website
npm run dev
```
Visit: http://localhost:5173

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```
Running on: http://localhost:5000

### Step 3: View Your Portfolio
Open your browser and go to http://localhost:5173

## What's Included

### Frontend Components
- ✅ Navbar with smooth scrolling
- ✅ Hero section with CTA buttons
- ✅ About section with professional summary
- ✅ Skills section (Testing, Development, Soft Skills)
- ✅ Experience timeline with job details
- ✅ Projects showcase with technologies
- ✅ Contact form (connected to backend)
- ✅ Footer with social links

### Backend Features
- ✅ Express API server with CORS enabled
- ✅ MongoDB integration via Mongoose
- ✅ Projects management (CRUD operations)
- ✅ Skills data API
- ✅ Contact form submission handler
- ✅ Environment variable configuration

## Database Setup

### Using MongoDB Locally
1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   ```bash
   mongod
   ```

### Using MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get connection string
3. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   ```

## Customization Tips

### Change Brand Colors
Edit the gradient colors in CSS files:
- `portfolio-website/src/components/Navbar.css`, line 3
- `portfolio-website/src/components/Hero.css`, line 1
- `portfolio-website/src/components/Contact.css`, line 5

### Update Your Information
1. **Name & Title**: Edit Hero.jsx (line 21-22)
2. **Email**: Edit Contact.jsx (line 48) and Footer.jsx (line 12)
3. **Phone**: Edit Contact.jsx (line 54)
4. **About Text**: Edit About.jsx (line 10-18)

### Add Your Projects
Send a POST request to add projects:
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Your Project",
    "description": "Description",
    "technologies": ["Tech1", "Tech2"],
    "github": "https://github.com/...",
    "demo": "https://..."
  }'
```

## Building for Production

### Frontend Build
```bash
cd portfolio-website
npm run build
```
Output: `portfolio-website/dist/` (ready for deployment)

### Backend Ready for Production
Just ensure MongoDB connection string and PORT are correctly set in `.env`

## Deployment Options

### Frontend - Vercel (Recommended)
1. Push to GitHub
2. Connect Vercel to your GitHub repo
3. Set VITE_API_URL in Vercel environment variables
4. Deploy

### Backend - Render or Railway
1. Connect your GitHub repo
2. Set environment variables
3. Deploy

## Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access if using Monday Atlas

### "Frontend can't reach backend"
- Check backend is running on port 5000
- Verify VITE_API_URL in frontend `.env`
- Check browser console for CORS errors

### "Port already in use"
Change PORT in backend `.env` or kill process:
```bash
lsof -i :5000  # Find process
kill -9 <PID>  # Kill it
```

## Support & Resources

- React Documentation: https://react.dev
- Express Documentation: https://expressjs.com
- MongoDB Documentation: https://docs.mongodb.com
- Vite Documentation: https://vitejs.dev

Enjoy your new portfolio website! 🚀
