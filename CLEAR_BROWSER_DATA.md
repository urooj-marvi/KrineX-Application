# 🔧 Fix Token Authentication Issue

## Problem
You're getting "Invalid or expired token" error when trying to add batteries.

## Root Cause
When the backend server restarts, it generates a new JWT secret. Your browser still has the old token from the previous session, which is now invalid.

## Quick Fix (Choose ONE method)

### Method 1: Clear Browser Storage (Recommended)
1. Open your browser (Chrome/Edge/Firefox)
2. Press `F12` to open Developer Tools
3. Go to the **Console** tab
4. Type this command and press Enter:
   ```javascript
   localStorage.clear()
   ```
5. Refresh the page (`F5`)
6. Login again with your credentials

### Method 2: Manual Logout/Login
1. Click the **Logout** button in your dashboard
2. Login again with your credentials

### Method 3: Clear Browser Data
1. Press `Ctrl + Shift + Delete`
2. Select "Cookies and other site data"
3. Select "Cached images and files"
4. Click "Clear data"
5. Refresh the page and login again

## Verify It's Fixed

After clearing and logging in again:
1. Open Developer Tools (`F12`)
2. Go to **Console** tab
3. Try adding a battery
4. You should see these logs:
   - `🔑 Sending request with token: ...`
   - `✅ Token valid for user: your-email@example.com`
   - `📦 Adding battery for user: your-email@example.com`
   - `✅ Battery added successfully`

## Prevention

The updated code now automatically:
- Logs token information for debugging
- Clears invalid tokens automatically
- Redirects to login when token expires
- Shows an alert when session expires

## Still Having Issues?

1. Make sure backend is running: `node react-landing-site/server/server.js`
2. Check backend terminal shows: `✅ Ready`
3. Check browser console for error messages
4. Verify you're using the correct login credentials
