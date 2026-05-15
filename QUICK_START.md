# BOR Water Utility - Quick Start Guide

## Installation & Setup

```bash
# Navigate to project directory
cd /Users/tracecorp/Desktop/Tracecorp/erpsystem/website

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

---

## Demo Credentials

Use these meter numbers to test the customer portal:

| Meter Number | Customer Name | Phone | Status |
|---|---|---|---|
| **MTR-88921** | Ahmed Hassan | +966501234567 | Active |
| **MTR-88922** | Fatima Al-Rashid | +966502345678 | Active |
| **MTR-88923** | Mohammed Al-Dosari | +966503456789 | Active |

---

## Quick Navigation

### Customer Portal
- **Login:** `http://localhost:5173/customer-login`
- **Dashboard:** `http://localhost:5173/customer-dashboard`
- **Bills:** `http://localhost:5173/customer-bills`
- **Payments:** `http://localhost:5173/customer-payments`
- **Complaints:** `http://localhost:5173/customer-complaints`
- **Water Usage:** `http://localhost:5173/customer-usage`
- **Submit Complaint:** `http://localhost:5173/submit-complaint`

### Public Pages
- **Home:** `http://localhost:5173/`
- **About:** `http://localhost:5173/about`
- **Services:** `http://localhost:5173/services`
- **Billing Info:** `http://localhost:5173/billing`
- **FAQ:** `http://localhost:5173/faq`
- **Contact:** `http://localhost:5173/contact`

### Admin Dashboard
- **Admin Home:** `http://localhost:5173/admin`
- **Water Operations:** `http://localhost:5173/admin/water-operations`
- **Asset Management:** `http://localhost:5173/admin/asset-management`
- **Analytics:** `http://localhost:5173/admin/analytics`

---

## Testing Scenarios

### Scenario 1: Customer Login & Dashboard
1. Go to `/customer-login`
2. Enter meter number: `MTR-88921`
3. Click "Login to Portal"
4. View dashboard with account summary
5. Check complaint statistics
6. Click "View Bills" button

### Scenario 2: View Bills & Payments
1. From dashboard, click "View Bills"
2. See bill summary (Total, Paid, Outstanding)
3. View bill history table
4. Click "Download" to simulate invoice download
5. Click "Make Payment" to go to payments page
6. View payment history

### Scenario 3: Water Usage Analytics
1. From dashboard, click "Water Usage"
2. View consumption statistics
3. Check trend analysis
4. Interact with line chart
5. Interact with bar chart
6. Read conservation tips

### Scenario 4: Submit Complaint (Logged In)
1. From dashboard, click "Submit Complaint"
2. Form auto-fills with customer data
3. Select complaint type: "Water Leakage"
4. Enter description
5. Click "Submit Complaint"
6. See success message

### Scenario 5: Submit Complaint (Public)
1. Go to `/submit-complaint` without logging in
2. Enter meter number: `MTR-88924`
3. Enter name: "Noor Al-Otaibi"
4. Enter phone: "+966504567890"
5. Select complaint type: "Low Pressure"
6. Enter description
7. Click "Submit Complaint"
8. See success message with option to login

### Scenario 6: Data Isolation Test
1. Login with MTR-88921
2. Note the bills and complaints shown
3. Logout (click "Logout" button)
4. Login with MTR-88922
5. Verify different bills and complaints
6. Verify MTR-88921 data is NOT visible

### Scenario 7: Complaint Filtering
1. Login with MTR-88921
2. Go to "My Complaints"
3. Click "Pending" filter
4. See only pending complaints
5. Click "In Progress" filter
6. See only in-progress complaints
7. Click "All" to see all

---

## Key Features to Test

### ✅ Authentication
- [ ] Login with valid meter number
- [ ] Login with invalid meter number (error)
- [ ] Logout functionality
- [ ] Session persistence (refresh page)

### ✅ Data Isolation
- [ ] Login with MTR-88921, verify data
- [ ] Logout and login with MTR-88922
- [ ] Verify different data is shown
- [ ] No cross-customer data visible

### ✅ Bills Management
- [ ] View bill summary cards
- [ ] See bill history table
- [ ] Check status badges (Paid/Pending/Overdue)
- [ ] Download invoice (mock)

### ✅ Payments
- [ ] View payment statistics
- [ ] See transaction history
- [ ] Check payment methods
- [ ] Verify transaction details

### ✅ Complaints
- [ ] Submit complaint (logged in)
- [ ] Submit complaint (public)
- [ ] View complaint list
- [ ] Filter by status
- [ ] Check status badges

### ✅ Water Usage
- [ ] View consumption statistics
- [ ] Check trend analysis
- [ ] Interact with line chart
- [ ] Interact with bar chart

### ✅ UI/UX
- [ ] Responsive design (resize browser)
- [ ] Loading states (during login)
- [ ] Error messages (invalid meter)
- [ ] Success messages (form submission)
- [ ] Navigation links work
- [ ] Back buttons work

---

## Mock Data Available

### Customers (10 total)
- MTR-88921 to MTR-88930
- Each with unique name, email, phone, address

### Bills (9 total)
- 3 bills per customer
- Status: Paid, Pending, Overdue
- Amounts: 380-720 SR

### Payments (4 total)
- Various payment methods
- All completed status
- Dates in Jan-Feb 2024

### Complaints (10 total)
- Various types (leakage, no water, billing, etc.)
- Status: Pending, In Progress, Resolved
- Priority: Low, Medium, High, Critical

### Water Usage (15 days)
- Daily consumption data
- Average consumption line
- Trend analysis

---

## Troubleshooting

### Issue: "Meter number not found"
**Solution:** Use one of the demo credentials listed above

### Issue: "This account is inactive"
**Solution:** Try MTR-88925 (suspended account) - will show error

### Issue: Page not loading
**Solution:** 
1. Check if dev server is running (`npm run dev`)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Refresh page (Ctrl+R)

### Issue: Charts not displaying
**Solution:**
1. Wait for page to fully load
2. Check browser console for errors
3. Ensure Recharts is installed (`npm install recharts`)

### Issue: localStorage not working
**Solution:**
1. Check if localStorage is enabled in browser
2. Clear browser data and try again
3. Use incognito/private mode

---

## Performance Tips

- Use Chrome DevTools for performance profiling
- Check Network tab for API calls (all mocked)
- Use React DevTools to inspect component state
- Monitor localStorage usage (Session data only)

---

## Next Steps

### For Development
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open browser to `http://localhost:5173`
4. Test all scenarios above

### For Production
1. Build: `npm run build`
2. Preview: `npm run preview`
3. Deploy to hosting (Netlify, Vercel, etc.)

### For Backend Integration
1. Replace mock data with API calls
2. Implement real authentication
3. Connect to database
4. Add payment gateway
5. Implement email notifications

---

## Support

For issues or questions:
1. Check CUSTOMER_SYSTEM_GUIDE.md for detailed documentation
2. Review code comments in source files
3. Check browser console for errors
4. Test with demo credentials

---

**Happy Testing! 🚀**

---

**Last Updated:** February 2024
**Version:** 1.0.0
