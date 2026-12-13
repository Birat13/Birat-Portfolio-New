# ✅ Portfolio Website Setup Checklist

Complete this checklist to get your portfolio running!

## Phase 1: VS Code Setup

- [ ] Open VS Code
- [ ] Open workspace: `code portfolio.code-workspace`
  - Or use File → Open Folder → select "Resume Code"
- [ ] Install recommended extensions when prompted
  - [ ] Prettier (code formatter)
  - [ ] ESLint (code quality)
  - [ ] Tailwind CSS IntelliSense
  - [ ] ES7+ React Snippets
  - [ ] MongoDB extension
- [ ] Open integrated terminal: `Ctrl + \``

## Phase 2: Frontend Setup

- [ ] Navigate to frontend folder:
  ```bash
  cd portfolio-website
  ```
- [ ] Install dependencies (first time only):
  ```bash
  npm install
  ```
- [ ] Start development server:
  ```bash
  npm run dev
  ```
- [ ] ✅ **Verify**: Visit http://localhost:5173 in your browser
- [ ] **Check**: All sections visible (Navbar, Hero, About, Skills, etc.)

## Phase 3: Backend Setup

- [ ] Open new terminal window/tab: `Ctrl + Shift + \``
- [ ] Navigate to backend folder:
  ```bash
  cd backend
  ```
- [ ] Install dependencies (first time only):
  ```bash
  npm install
  ```
- [ ] **Note**: First time using MongoDB locally?
  - [ ] Install MongoDB Community Edition
  - [ ] Start MongoDB service: `mongod`
  - Or use MongoDB Atlas (cloud)
- [ ] Start backend server:
  ```bash
  npm run dev
  ```
- [ ] ✅ **Verify**: Backend running on http://localhost:5000
- [ ] Check terminal shows: "Server is running on port 5000"

## Phase 4: Test Connection

- [ ] Frontend and Backend both running ✅
- [ ] Open browser developer tools: `F12`
- [ ] Go to http://localhost:5173
- [ ] Open "Network" tab
- [ ] Try clicking "Get In Touch" button
- [ ] Check API calls are successful
- [ ] Try submitting contact form
- [ ] ✅ **Verify**: Form submission succeeds

## Phase 5: Customization

### Update Your Information
- [ ] Edit `portfolio-website/src/components/Hero.jsx`
  - [ ] Update your name (line 21)
  - [ ] Update your title (line 22)
- [ ] Edit `portfolio-website/src/components/Contact.jsx`
  - [ ] Update email address (line 48)
- [ ] Edit `portfolio-website/src/components/Footer.jsx`
  - [ ] Update email in link (line 12)
- [ ] Edit `portfolio-website/src/components/Contact.jsx`
  - [ ] Update phone number (line 54)

### Update Content Sections
- [ ] Review `About.jsx` - matches your resume
- [ ] Review `Experience.jsx` - job titles, dates, responsibilities
- [ ] Review `Skills.jsx` - all your skills listed
- [ ] Review `Projects.jsx` - your projects described well

### Customize Design (Optional)
- [ ] Update colors in CSS files:
  - [ ] `Navbar.css` - line 3
  - [ ] `Hero.css` - line 1
  - [ ] `Contact.css` - line 5
- [ ] Font sizes, padding, spacing as desired

## Phase 6: Database & Backend

### Local MongoDB Setup
- [ ] Install MongoDB Community Edition (if needed)
- [ ] Start MongoDB service
- [ ] Backend connects successfully

### MongoDB Atlas Setup (Recommended)
- [ ] Create account at mongodb.com/cloud/atlas
- [ ] Create cluster
- [ ] Get connection string
- [ ] Update `backend/.env`:
  ```
  MONGODB_URI=your_connection_string
  ```

### Test API Endpoints
- [ ] Install REST Client extension in VS Code
- [ ] Create `test.http` file in root directory
- [ ] Test each endpoint:
  - [ ] GET `/api/skills` - Returns skills
  - [ ] GET `/api/projects` - Returns projects
  - [ ] POST `/api/contact` - Accept form data
  - [ ] GET `/api/health` - Status OK

## Phase 7: Add Content via API

### Add Projects (Optional)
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
- [ ] Test adding a project
- [ ] Verify it appears on frontend

## Phase 8: Production Build

### Frontend Build
- [ ] Stop development server: `Ctrl + C`
- [ ] Run build command:
  ```bash
  npm run build
  ```
- [ ] ✅ **Verify**: `dist/` folder created with optimized files

### Backend Ready
- [ ] Backend is production-ready as-is
- [ ] Just ensure `.env` has production values

## Phase 9: Deployment (Optional)

### Deploy Frontend to Vercel
- [ ] Push project to GitHub
- [ ] Create account at vercel.com
- [ ] Connect GitHub repo
- [ ] Set environment variables:
  ```
  VITE_API_URL=your_backend_url
  ```
- [ ] Deploy with one click

### Deploy Backend to Render
- [ ] Create account at render.com
- [ ] Connect GitHub repo
- [ ] Set environment variables:
  ```
  MONGODB_URI=your_mongodb_url
  PORT=your_port
  NODE_ENV=production
  ```
- [ ] Deploy

## Final Checks

- [ ] ✅ Frontend running and looks good
- [ ] ✅ Backend running and responding
- [ ] ✅ Contact form submits successfully
- [ ] ✅ All information is your actual information
- [ ] ✅ Skills and experience match your resume
- [ ] ✅ Design looks polished
- [ ] ✅ Mobile responsiveness tested
- [ ] ✅ Form validation works
- [ ] ✅ API endpoints tested
- [ ] ✅ Ready to share with anyone!

---

## 🆘 If Something Goes Wrong

| Issue | Solution |
|-------|----------|
| **Port already in use** | Change PORT in `.env` or kill process: `lsof -i :5000` |
| **Module not found** | Run `npm install` in that directory |
| **MongoDB connection error** | Start MongoDB: `mongod` or update connection string |
| **API calls failing** | Check backend is running and no CORS errors |
| **Styles not loading** | Clear browser cache: `Ctrl + Shift + Delete` |
| **Cannot open workspace** | Use: `code .` instead, or File → Open Folder |

---

## 📚 Documentation Reference

- **Quick Start**: `QUICK_START.md`
- **VS Code Setup**: `VS_CODE_SETUP.md`
- **Full Docs**: `README.md`
- **Technical Details**: `PROJECT_SUMMARY.md`
- **All Docs Index**: `DOCUMENTATION_INDEX.md`

---

**Once all checkboxes are complete, your portfolio is ready to show the world! 🚀**

Estimated time: **15-20 minutes** for complete setup
