# 🔧 Troubleshooting Guide - Krinix

## Issue: Can't Add Battery

### Quick Checks:

1. **Is Backend Running?**
   ```bash
   # Check if you see this in Terminal 1:
   Server running on http://localhost:5000
   ```

2. **Are You Logged In?**
   - You must be logged in to add batteries
   - Check if you see your name in top-right corner

3. **Check Browser Console (F12):**
   - Press F12 in browser
   - Click "Console" tab
   - Look for errors (red text)
   - Share the error message

### Common Errors & Fixes:

#### Error: "Network Error" or "Failed to add battery"
**Cause:** Backend server not running or wrong port

**Fix:**
```bash
# Stop any running servers (Ctrl+C)
# Restart backend:
cd react-landing-site/server
node server.js
```

#### Error: "401 Unauthorized" or "Access token required"
**Cause:** Not logged in or token expired

**Fix:**
1. Logout (click Logout button)
2. Login again
3. Try adding battery again

#### Error: "Cannot read property 'data'"
**Cause:** API response format issue

**Fix:** Check if backend is the Node.js version (not Spring Boot)

### Step-by-Step Test:

1. **Open Browser Console (F12)**

2. **Click "+ Add Battery"**

3. **Fill Form:**
   - Name: `Test Battery`
   - Manufacturer: `AGS`
   - Category: `12V`
   - Stock: `100`
   - Price: `50000`

4. **Click "Add Battery"**

5. **Check Console for:**
   ```
   Submitting battery data: {name: "Test Battery", ...}
   Battery created successfully: {...}
   ```

6. **If You See Error:**
   - Copy the error message
   - Check which line it's on
   - Common issues:
     - "401" = Not logged in
     - "Network Error" = Backend not running
     - "500" = Server error (check backend terminal)

### Manual API Test:

Test if backend is working:

1. **Open new browser tab**
2. **Go to:** http://localhost:5000/api/batteries
3. **You should see:** `{"message":"Access token required"}`
   - This is GOOD! It means backend is running
4. **If you see:** "This site can't be reached"
   - Backend is NOT running - start it!

### Still Not Working?

**Share these details:**
1. Error message from browser console (F12)
2. Backend terminal output
3. What happens when you click "Add Battery"
4. Are you logged in? (see your name top-right?)

### Quick Reset:

If nothing works, try this:

```bash
# Terminal 1 - Stop and restart backend
Ctrl+C
cd react-landing-site/server
node server.js

# Terminal 2 - Stop and restart frontend  
Ctrl+C
cd react-landing-site
npm run dev

# Browser
1. Clear browser cache (Ctrl+Shift+Delete)
2. Go to http://localhost:5173
3. Register new account
4. Login
5. Try adding battery
```

### Success Indicators:

When it works, you'll see:
- ✅ Modal closes automatically
- ✅ New battery appears in Inventory table
- ✅ No error messages
- ✅ Console shows "Battery created successfully"

---

**Need more help? Share your browser console errors!**
