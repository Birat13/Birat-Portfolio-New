# VS Code Setup Guide

## Opening Your Project in VS Code

### Method 1: Open Workspace File (Recommended)
```bash
# From the Resume Code directory
code portfolio.code-workspace
```
This opens both frontend and backend folders in a single workspace view.

### Method 2: Open as Folder
```bash
# From the Resume Code directory
code .
```

### Method 3: From VS Code
1. Open VS Code
2. Click **File** → **Open Folder**
3. Navigate to `/Users/biratparajuli/Documents/Resume Code`
4. Click **Open**

## Installing Recommended Extensions

When you open the project, VS Code will suggest installing recommended extensions:

**Click "Install All" when prompted, or manually install:**

### Essential Extensions:
1. **Prettier** - Code formatter (`esbenp.prettier-vscode`)
2. **ESLint** - Code quality (`dbaeumer.vscode-eslint`)
3. **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`)
4. **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)
5. **MongoDB for VS Code** (`mongodb.mongodb-vscode`)

### Optional Extensions:
- **REST Client** - Test API endpoints directly in VS Code
- **GitLens** - Advanced Git features
- **GitHub Copilot** - AI code suggestions (Requires subscription)
- **Thunder Client** - Postman alternative in VS Code

## Project Structure in VS Code

After opening the workspace, you'll see:
```
PORTFOLIO (Workspace)
├── Frontend (React)
│   ├── src/
│   │   ├── components/     ← React components
│   │   ├── services/       ← API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
└── Backend (Express)
    ├── routes/             ← API endpoints
    ├── models/             ← Database schemas
    ├── config/             ← Configuration
    ├── server.js           ← Main server file
    └── package.json
```

## Integrated Terminal Setup

### Terminal 1 - Frontend (Ctrl + `)
```bash
cd portfolio-website
npm install  # First time only
npm run dev
```

### Terminal 2 - Backend (Ctrl + Shift + `)
```bash
cd backend
npm install  # First time only
npm run dev
```

### Or use VS Code's built-in terminal management:
1. Click **Terminal** → **New Terminal**
2. Split terminal by clicking the split icon
3. Select each terminal and run the commands above

## Debugging Configuration

### Debug Backend
1. Click **Run and Debug** (Ctrl + Shift + D)
2. Select **"Backend - Debug"** from dropdown
3. Press **F5** or click **Start Debugging**
4. Server will start in debug mode in integrated terminal

### Debug Frontend
1. Make sure frontend is running (`npm run dev`)
2. Open http://localhost:5173 in Chrome
3. Press **Ctrl + Shift + J** to open Chrome DevTools
4. In VS Code, select **"Debug Frontend"** and press F5

## VS Code Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + \`` | Toggle integrated terminal |
| `Ctrl + B` | Toggle sidebar |
| `Ctrl + P` | Quick file open |
| `Ctrl + Shift + F` | Global search |
| `Ctrl + /` | Toggle line comment |
| `Alt + Shift + F` | Format document |
| `F2` | Rename symbol |
| `Ctrl + D` | Select next occurrence |
| `F5` | Start debugging |
| `Ctrl + J` | Toggle panel |

## Code Settings Applied

Your workspace has been configured with:
- **Tab Size**: 2 spaces
- **Auto-format on Save**: Enabled (Prettier)
- **Auto-fix ESLint**: Enabled on save
- **Word Wrap**: Enabled
- **Trim Trailing Whitespace**: Enabled

## File Navigation

### Quick Open Files
- Press `Ctrl + P`
- Type filename (e.g., "Navbar.jsx", "server.js")
- Select from dropdown

### Go to Symbol
- Press `Ctrl + Shift + O` to find symbols in current file
- Press `Ctrl + T` to find symbols in workspace

## Useful VS Code Features

### 1. Multi-Cursor Editing
- `Ctrl + D` - Select next occurrence
- `Ctrl + Shift + L` - Select all occurrences
- `Alt + Click` - Add cursor at position

### 2. Snippets
Type common patterns and press Tab:
- `rfc` - React Functional Component
- `usestate` - useState hook
- `useeffect` - useEffect hook

### 3. Extension Settings
Open command palette (`Ctrl + Shift + P`) and type:
- `Prettier: Format Document` - Format current file
- `ESLint: Fix all auto-fixable problems` - Auto-fix issues
- `Extension settings` - Configure installed extensions

## REST Client - Test API Endpoints

Create a file `test.http` in the root directory:

```http
### Get All Projects
GET http://localhost:5000/api/projects

### Get Skills
GET http://localhost:5000/api/skills

### Submit Contact Form
POST http://localhost:5000/api/contact
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "message": "Test message"
}

### Health Check
GET http://localhost:5000/api/health
```

Then click **"Send Request"** above each request to test!

## Performance Tips

1. **Disable unused extensions** for faster startup
2. **Use workspaces** instead of opening multiple folders
3. **Enable file auto-save**: File → Auto Save
4. **Clear search results** to free memory
5. **Restart VS Code** if performance degrades

## Troubleshooting

### Extensions Not Installing
- Click View → Extensions
- Search for extension name
- Click "Install"

### Prettier Not Formatting
- Open command palette (Ctrl + Shift + P)
- Type "Format Document"
- Select "Prettier" if prompted for formatter

### Terminal Not Showing
- Press Ctrl + \` to toggle terminal
- Or: View → Terminal

### IntelliSense Not Working
- Try reloading window: Ctrl + Shift + P → "Reload Window"
- Remove `.vscode/settings.json` and recreate it
- Reinstall extensions

## Recommended Reading

- [VS Code Docs](https://code.visualstudio.com/docs)
- [React in VS Code](https://code.visualstudio.com/docs/nodejs/reactjs-tutorial)
- [Debugging Node.js](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)

---

**You're all set! Your project is ready to work with in VS Code. Happy coding! 🚀**
