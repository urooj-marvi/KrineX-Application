# 🔧 Fix: Invalid or Expired Token

## The Problem:
You're getting "Invalid or expired token" when trying to add batteries.

## The Solution:

### Step 1: Stop Both Servers
Press `Ctrl+C` in both terminals

### Step 2: Restart Backend (Terminal 1)
```bash
cd react-landing-site/server
node server.js
```

**You should see:**
```
╔════════════════════════════════════════╗
║   🔋 KRINIX BACKEND SERVER RUNNING    ║
╠════════════════════════════════════════╣
║  Port: 5000                            ║
║  URL: http://localhost:5000            ║
║  Status: ✅ Ready                       ║
╚════════════════════════════════════════╝
```

### Step 3: Restart Frontend (Terminal 2)
```bash
cd react-landing-site
npm run dev
```

### Step 4: Clear Browser & Re-login

1. **Open Browser** (http://localhost:5173)
2. **Press F12** (open console)
3. **Clear Storage:**
   - Go to "Application" tab
   - Click "Local Storage" → "http://localhost:5173"
   - Right-click → "Clear"
4. **Refresh page** (F5)
5. **Login again** with your credentials

### Step 5: Test Adding Battery

1. Click **"Inventory"** tab
2. Click **"+ Add Battery"**
3. Fill form and submit
4. **Check backend terminal** - you should see:
   ```
   ✅ User logged in: your@email.com
   🔑 Token generated: eyJhbGciOiJIUzI1NiIs...
   🔐 Auth check - Header: Present
   🔑 Token: eyJhbGciOiJIUzI1NiIs...
   ✅ Token valid for user: your@email.com
   📦 Adding battery for user: your@email.com
   ✅ Battery added successfully
   ```

## Why This Happens:

1. **Old token in browser** - From previous session
2. **Backend restarted** - New JWT secret generated
3. **Token mismatch** - Old token doesn't match new secret

## Prevention:

Always clear browser storage when restarting backend!

**Quick Clear:**
```javascript
// Paste in browser console (F12):
localStorage.clear();
location.reload();
```

## Still Not Working?

**Check these in backend terminal:**
- ✅ `User logged in: your@email.com`
- ✅ `Token generated: ...`
- ✅ `Token valid for user: ...`

**If you see:**
- ❌ `No token provided` → Not logged in
- ❌ `Token verification failed` → Clear browser storage
- ❌ `Invalid or expired token` → Logout and login again

---

**After following these steps, battery addition will work!** 🔋
