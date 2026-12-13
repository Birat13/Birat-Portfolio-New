# 🎯 How to Open Project in VS Code (Step-by-Step)

## Method 1: Open Workspace File (Best Method) ⭐

This is the easiest and recommended way to open your entire project with both frontend and backend folders.

### Steps:

1. **Open Terminal/Command Prompt**

2. **Navigate to your project folder:**
   ```bash
   cd "/Users/biratparajuli/Documents/Resume Code"
   ```

3. **Open with workspace file:**
   ```bash
   code portfolio.code-workspace
   ```

4. **Wait for VS Code to open**
   - You'll see both "Frontend (React)" and "Backend (Express)" folders in the Explorer
   - Extensions recommendations popup appears → Click "Install All"

---

## Method 2: Open as Regular Folder

### Steps:

1. **Open Terminal:**
   ```bash
   cd "/Users/biratparajuli/Documents/Resume Code"
   ```

2. **Open the folder:**
   ```bash
   code .
   ```

3. **VS Code opens with the entire folder**

---

## Method 3: Use VS Code GUI

1. **Open VS Code**

2. **Click: File → Open Folder**

3. **Navigate to:** `/Users/biratparajuli/Documents/Resume Code`

4. **Select folder and click "Open"**

---

## After Opening in VS Code

### Step 1: Install Extensions ✅
When prompted about recommended extensions:
- ✅ Click **"Install All"**
- Or manually install from Extensions tab (Ctrl + Shift + X)

### Step 2: Set Up Split Terminals

**Terminal 1 - Frontend:**
```bash
Press: Ctrl + `
Type: cd portfolio-website && npm run dev
Press: Enter
```

**Terminal 2 - Backend:**
```bash
Press: Ctrl + Shift + `  (creates new terminal)
Type: cd backend && npm run dev
Press: Enter
```

### Step 3: View in Browser
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

---

## File Structure in VS Code

After opening, you'll see:

```
📁 Resume Code (Root)
├── 📁 portfolio-website     ← Frontend (React)
│   ├── 📁 src
│   │   ├── 📁 components   ← React components
│   │   ├── 📁 services     ← API calls
│   │   └── App.jsx
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── 📁 backend               ← Backend (Express)
│   ├── 📁 routes          ← API endpoints
│   ├── 📁 models          ← Database schemas
│   ├── server.js
│   └── package.json
├── 📄 README.md            ← Full documentation
├── 📄 QUICK_START.md       ← Quick setup guide
├── 📄 VS_CODE_SETUP.md     ← VS Code tips
├── 📄 portfolio.code-workspace
└── 📁 .vscode              ← VS Code settings
```

---

## Using Split Terminal View

### To split terminals horizontally:
1. Have one terminal open
2. Click the **split button** (icon with two rectangles) in terminal tab
3. Now you have 2 terminals side-by-side

### Front-end terminal:
```bash
cd portfolio-website
npm run dev
```
✅ Opens at http://localhost:5173

### Back-end terminal:
```bash
cd backend
npm run dev
```
✅ Runs on http://localhost:5000

---

## Quick Tips

| Action | Shortcut |
|--------|----------|
| Toggle Terminal | `Ctrl + \`` |
| New Terminal | `Ctrl + Shift + \`` |
| Split Terminal | Click split icon in terminal |
| Open File (Quick) | `Ctrl + P` then type filename |
| Format Document | `Alt + Shift + F` |
| Go to Line | `Ctrl + G` then number |
| Find and Replace | `Ctrl + H` |
| Comment/Uncomment | `Ctrl + /` |
| Zoom In | `Ctrl + +` |
| Zoom Out | `Ctrl + -` |

---

## File Locations for Quick Editing

Quick access to important files (Press `Ctrl + P` and type):

### Frontend Components
- `Navbar.jsx` - Navigation bar
- `Hero.jsx` - Welcome section (update name/title here)
- `About.jsx` - Professional summary
- `Skills.jsx` - Technical skills
- `Experience.jsx` - Work history
- `Projects.jsx` - Your projects
- `Contact.jsx` - Contact form (update email here)
- `Footer.jsx` - Footer

### Backend Files
- `server.js` - Main backend file
- `routes/projects.js` - Project endpoints
- `models/Project.js` - Project database schema
- `models/Contact.js` - Contact database schema

---

## Troubleshooting Opening in VS Code

### Issue: Terminal not visible
**Solution:** Press `Ctrl + \`` to toggle terminal

### Issue: Can't find files
**Solution:** Use Quick Open: `Ctrl + P` then type filename

### Issue: Extensions not recommended
**Solution:**
1. Open Extensions: `Ctrl + Shift + X`
2. Search for extension name
3. Click "Install"

### Issue: Terminal commands not found
**Solution:**
1. Make sure you're in correct folder
2. Run `npm install` first
3. Check Node.js is installed: `node --version`

---

## Next Steps

1. ✅ Open with `code portfolio.code-workspace`
2. ✅ Install recommended extensions
3. ✅ Open split terminals
4. ✅ Start frontend: `cd portfolio-website && npm run dev`
5. ✅ Start backend: `cd backend && npm run dev`
6. ✅ Visit http://localhost:5173
7. ✅ Start coding!

---

**You're ready to go! Open your workspace and start building! 🚀**

For more help, see:
- `QUICK_START.md` - Setup guide
- `VS_CODE_SETUP.md` - VS Code tips
- `README.md` - Full documentation
