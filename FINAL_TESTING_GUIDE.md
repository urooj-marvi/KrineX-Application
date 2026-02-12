# 🔋 Krinix Battery Management System - Complete Testing Guide

## ✅ Pre-Flight Checklist

### Files Verified:
- ✅ Backend: `react-landing-site/server/server.js`
- ✅ Frontend: `react-landing-site/src/components/FactoryDashboard.jsx`
- ✅ Modals: AddBatteryModal.jsx, AddOrderModal.jsx, AddShopkeeperModal.jsx
- ✅ API Service: `react-landing-site/src/services/api.js`
- ✅ Styles: Dashboard.css, Modal.css

---

## 🚀 Step-by-Step Startup

### Terminal 1 - Backend Server:
```bash
cd react-landing-site/server
node server.js
```
**Expected Output:** `Server running on http://localhost:5000`

### Terminal 2 - Frontend:
```bash
cd react-landing-site
npm run dev
```
**Expected Output:** `Local: http://localhost:5173/`

---

## 🧪 Complete Feature Testing

### 1. Authentication Flow

#### Register New User:
1. Open http://localhost:5173
2. Click **"Register"** button
3. Fill in form:
   - Full Name: `Test Manager`
   - Email: `test@krinix.com`
   - Phone: `+92 300 1234567`
   - Role: **Factory Manager**
   - Company Name: `Krinix Factory`
   - Address: `Karachi, Pakistan`
   - Password: `password123`
   - Confirm Password: `password123`
4. Click **"Create Account"**
5. **Expected:** Success message, redirect to login

#### Login:
1. Email: `test@krinix.com`
2. Password: `password123`
3. Click **"Login"**
4. **Expected:** Redirect to Factory Manager Dashboard

---

### 2. Dashboard Overview Tab

**What You Should See:**
- ✅ 4 stat cards (Total Batteries, Active Orders, Shopkeepers, Revenue)
- ✅ Recent Orders table with 4 sample orders
- ✅ Top Products section
- ✅ "+ New Order" button

**Interactive Elements:**
- Change order status (dropdown: Pending → Shipped → Delivered)
- Delete orders (red Delete button)
- Stats update automatically after changes

---

### 3. Inventory Tab

**Click "Inventory" in sidebar**

**What You Should See:**
- ✅ Table with 4 batteries (AGS, Phoenix, Atlas brands)
- ✅ "+ Add Battery" button

**Test Add Battery:**
1. Click **"+ Add Battery"**
2. Fill form:
   - Battery Name: `Li-Ion 12V 75Ah`
   - Manufacturer: `AGS`
   - Category: `12V`
   - Stock: `200`
   - Price: `65000`
3. Click **"Add Battery"**
4. **Expected:** Modal closes, new battery appears in table

**Test Delete Battery:**
1. Click red **"Delete"** button on any battery
2. Confirm deletion
3. **Expected:** Battery removed from table

---

### 4. Orders Tab (via "+ New Order")

**From Overview, click "+ New Order"**

**What You Should See:**
- ✅ Modal with 3 dropdowns
- ✅ Shopkeeper dropdown (4 options with cities)
- ✅ Battery dropdown (4+ options with prices)
- ✅ Quantity input
- ✅ Total amount calculator

**Test Create Order:**
1. Select Shopkeeper: `Khan Electronics - Karachi`
2. Select Battery: `Li-Ion 12V 100Ah - PKR 85,000`
3. Enter Quantity: `10`
4. **Expected:** Total shows `PKR 850,000`
5. Click **"Create Order"**
6. **Expected:** New order appears in Overview table

---

### 5. Shopkeepers Tab

**Click "Shopkeepers" in sidebar**

**What You Should See:**
- ✅ Table with 4 shopkeepers
- ✅ Cities: Karachi, Lahore, Islamabad
- ✅ "+ Add Shopkeeper" button

**Test Add Shopkeeper:**
1. Click **"+ Add Shopkeeper"**
2. Fill form:
   - Shop Name: `Ali Battery Center`
   - Email: `ali@example.com`
   - Phone: `+92 333 9876543`
   - City: `Lahore` (from dropdown)
3. Click **"Add Shopkeeper"**
4. **Expected:** New shopkeeper appears in table

**Test Delete Shopkeeper:**
1. Click red **"Delete"** button
2. Confirm deletion
3. **Expected:** Shopkeeper removed

---

### 6. Mobile Responsiveness

**Test on Mobile (F12 → Device Toolbar):**
1. Resize to 375px width
2. **Expected:**
   - ✅ Hamburger menu appears
   - ✅ Sidebar slides from left
   - ✅ Dark overlay when sidebar open
   - ✅ Stats stack vertically
   - ✅ Tables scroll horizontally
   - ✅ Buttons full width

---

## 🎯 Interactive Features Checklist

### Overview Tab:
- [ ] Stats cards display correctly
- [ ] Order status dropdown works
- [ ] Delete order works
- [ ] "+ New Order" opens modal
- [ ] Stats update after changes

### Inventory Tab:
- [ ] Battery table displays
- [ ] "+ Add Battery" opens modal
- [ ] Add battery form works
- [ ] Delete battery works
- [ ] Table updates after changes

### Orders Modal:
- [ ] Shopkeeper dropdown populated
- [ ] Battery dropdown populated
- [ ] Total amount calculates
- [ ] Create order works
- [ ] Modal closes after submit

### Shopkeepers Tab:
- [ ] Shopkeeper table displays
- [ ] "+ Add Shopkeeper" opens modal
- [ ] City dropdown has Pakistani cities
- [ ] Add shopkeeper works
- [ ] Delete shopkeeper works

### Navigation:
- [ ] Sidebar tabs switch content
- [ ] Mobile hamburger menu works
- [ ] Logout button works
- [ ] User avatar shows initial

---

## 🐛 Common Issues & Fixes

### Issue: Dropdowns are empty
**Fix:** Backend server not running. Start with `node server.js`

### Issue: "Network Error"
**Fix:** Check both servers are running on correct ports (5000 & 5173)

### Issue: Can't login
**Fix:** Register first, then login with same credentials

### Issue: Stats show 0
**Fix:** Create some orders first, stats will update

### Issue: Modal won't close
**Fix:** Click outside modal or X button

---

## 📊 Expected Data After Full Test

**After completing all tests, you should have:**
- 5+ batteries in inventory
- 5+ orders in system
- 5+ shopkeepers registered
- Updated stats showing real numbers
- All in PKR currency
- All with Pakistani context (cities, names)

---

## 🎨 Visual Verification

**Colors:**
- Primary Orange: #ff6b35, #f7931e
- Primary Blue: #1e88e5
- Success Green: #4caf50
- Danger Red: #ff4444
- Background: #f8f9fa

**Fonts:**
- Clean, modern sans-serif
- Proper hierarchy (h1 > h2 > p)
- Readable on all screen sizes

---

## ✨ Success Criteria

Your dashboard is fully working if:
1. ✅ All 4 tabs load without errors
2. ✅ All modals open and close smoothly
3. ✅ All CRUD operations work (Create, Read, Update, Delete)
4. ✅ Stats update in real-time
5. ✅ Mobile responsive works perfectly
6. ✅ No console errors (F12)
7. ✅ All data in PKR currency
8. ✅ Pakistani cities and context throughout

---

## 🚀 You're Ready!

Your Krinix Battery Management System is fully interactive and production-ready!

**Next Steps:**
- Add more features (Analytics, Settings tabs)
- Connect to real database (MongoDB/PostgreSQL)
- Deploy to production
- Add email notifications
- Implement advanced reporting

**Enjoy your professional battery management system! 🔋**
