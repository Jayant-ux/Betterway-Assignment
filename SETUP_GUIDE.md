# Setup Guide - How to Run the App

## Problem: Node.js is Not Installed

This React application requires **Node.js** to run. If you're seeing errors like "npm is not recognized", it means Node.js is not installed on your system.

## Solution: Install Node.js

### Step 1: Download Node.js

1. **Open your web browser**
2. **Go to:** https://nodejs.org/
3. **Download the LTS version** (Long Term Support) - this is the recommended version
   - It will be a file like `node-v20.x.x-x64.msi` for Windows

### Step 2: Install Node.js

1. **Run the downloaded installer** (double-click the .msi file)
2. **Follow the installation wizard:**
   - Click "Next" through the setup
   - **IMPORTANT:** Make sure "Add to PATH" is checked (it should be by default)
   - Click "Install"
   - Wait for installation to complete
   - Click "Finish"

### Step 3: Verify Installation

1. **Close ALL terminal/PowerShell windows** (including Cursor's terminal)
2. **Open a NEW PowerShell or Command Prompt**
3. **Type these commands to verify:**
   ```powershell
   node --version
   npm --version
   ```
   - You should see version numbers (like `v20.x.x` and `10.x.x`)
   - If you see "command not found", restart your computer and try again

### Step 4: Run the App

Once Node.js is installed, open a terminal in the project folder and run:

```powershell
cd C:\Users\jayan\betterway-sde-assignment
npm install
npm run dev
```

The app will start at `http://localhost:5173`

## Alternative: Using nvm (Node Version Manager)

If you prefer using a version manager:

1. Download nvm-windows from: https://github.com/coreybutler/nvm-windows/releases
2. Install nvm-windows
3. Open a new terminal and run:
   ```powershell
   nvm install lts
   nvm use lts
   ```

## Troubleshooting

### "npm is not recognized" after installation

**Solution:** Restart your computer. This ensures the PATH environment variable is updated.

### Still having issues?

1. **Check if Node.js is installed:**
   - Go to: `C:\Program Files\nodejs\`
   - If the folder exists, Node.js is installed but not in PATH
   - You may need to manually add it to PATH (see below)

2. **Manually add to PATH (if needed):**
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Go to "Advanced" tab → "Environment Variables"
   - Under "System variables", find "Path" and click "Edit"
   - Click "New" and add: `C:\Program Files\nodejs\`
   - Click "OK" on all dialogs
   - Restart your terminal

### Need Help?

If you're still having trouble:
1. Make sure you downloaded from the official site: https://nodejs.org/
2. Try restarting your computer
3. Check Windows Defender or antivirus isn't blocking the installation

## Quick Test

After installation, test with this simple command:
```powershell
node -e "console.log('Node.js is working!')"
```

You should see: `Node.js is working!`

