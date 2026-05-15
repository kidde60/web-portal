# Smart Utility Simulation System - Implementation Guide

## 🚀 Quick Start

### 1. Install & Run
```bash
cd /Users/tracecorp/Desktop/Tracecorp/erpsystem/website
npm install
npm run dev
```

### 2. Access the System
- **Control Center (Main Demo):** `http://localhost:5173/admin/control-center`
- **Customer Portal:** `http://localhost:5173/customer-login`
- **Admin Dashboard:** `http://localhost:5173/admin`

---

## 📋 What's New

### New Files Created
1. **`src/hooks/useSystem.ts`** - Central state management hook
2. **`src/pages/admin/ControlCenterPage.tsx`** - Live operations dashboard

### Updated Files
1. **`src/App.tsx`** - Added control center route
2. **`src/types/index.ts`** - Added new types for system

---

## 🎯 Core Concepts

### useSystem Hook

A lightweight state management solution using only React hooks:

```typescript
import { useSystem } from '../hooks/useSystem';

const MyComponent = () => {
  const { 
    state,                    // Current system state
    createOutage,            // Create water outage
    resolveOutage,           // Resolve outage
    updateComplaintStatus,   // Update complaint
    generateBill,            // Generate bill
    recordPayment,           // Record payment
    addNotification,         // Add notification
    getCustomerComplaints,   // Get customer complaints
    getCustomerBills,        // Get customer bills
    getZoneOutages,          // Get zone outages
  } = useSystem(initialCustomers);

  return (
    // Use state and methods here
  );
};
```

### System State Structure

```typescript
{
  customers: [],           // All customers
  complaints: [],          // All complaints
  bills: [],              // All bills
  payments: [],           // All payments
  outages: [],            // All outages
  maintenanceTasks: [],   // All maintenance tasks
  notifications: [],      // All notifications
  systemHealth: 95,       // System health (0-100%)
  lastUpdate: "ISO date"  // Last update timestamp
}
```

---

## 🔧 How to Use useSystem

### Creating an Outage

```typescript
const handleCreateOutage = () => {
  const outage = {
    id: `outage_${Date.now()}`,
    zone: 'Zone A',
    reason: 'Scheduled maintenance',
    status: 'active',
    startTime: new Date().toISOString(),
    estimatedDuration: 2,
    affectedCustomers: 50,
  };
  
  createOutage(outage);
  // All customers in Zone A automatically get notified
};
```

### Updating Complaint Status

```typescript
const handleUpdateComplaint = (complaintId: string) => {
  updateComplaintStatus(complaintId, 'in_progress');
  // Customer automatically gets notification
};
```

### Generating a Bill

```typescript
const handleGenerateBill = (customerId: string) => {
  generateBill(customerId, 500); // 500 SR
  // Bill appears in customer portal
  // Customer gets notification
};
```

### Recording a Payment

```typescript
const handleRecordPayment = (billId: string, amount: number) => {
  recordPayment(billId, amount);
  // Bill status updates to 'paid'
  // Customer gets payment confirmation
};
```

---

## 📊 Control Center Features

### Overview Tab
- **KPI Cards:** Key metrics at a glance
- **Complaint Chart:** Pie chart of complaint types
- **Bills Chart:** Bar chart of bill statuses
- **Zone Chart:** Customer distribution
- **Activity Feed:** Real-time notifications

### Complaints Tab
- **Complaint Queue:** All pending complaints
- **Quick Actions:** Assign complaints
- **Real-time Updates:** Status changes propagate instantly

### Outages Tab
- **Zone Selector:** Choose zone
- **Create Outage:** Trigger water outage
- **Resolve Outage:** End outage
- **Active Outages:** List of ongoing outages

### Billing Tab
- **Generate Bill:** Create bill for customer
- **Record Payment:** Process payment
- **Outstanding Bills:** Count and total
- **Recent Bills:** Latest billing activity

---

## 🔐 Data Isolation

### Customer-Side Filtering

```typescript
// Only show customer's own complaints
const complaints = state.complaints.filter(c => c.meterNumber === currentUser.meterNumber);

// Only show customer's own bills
const bills = state.bills.filter(b => b.meterNumber === currentUser.meterNumber);

// Show customer's notifications + zone outages
const notifications = state.notifications.filter(n =>
  n.targetMeter === currentUser.meterNumber || 
  n.targetZone === currentUser.zone
);
```

### Admin Access

Admin has full access to all data without filtering.

---

## 🎨 UI Components

### Control Center Layout

```
┌─────────────────────────────────────────────────────┐
│  Live Operations Control Center    System Health: 95% │
├─────────────────────────────────────────────────────┤
│ [Overview] [Complaints] [Outages] [Billing]         │
├─────────────────────────────────────────────────────┤
│                                                       │
│  ┌──────────┬──────────┬──────────┬──────────┐      │
│  │ Customers│ Active   │ Pending  │Outstanding│      │
│  │   100    │   95     │   12     │    8     │      │
│  └──────────┴──────────┴──────────┴──────────┘      │
│                                                       │
│  ┌─────────────────┬─────────────────────────────┐  │
│  │ Complaints      │ Bills Status                │  │
│  │ (Pie Chart)     │ (Bar Chart)                 │  │
│  └─────────────────┴─────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐    │
│  │ Recent Activity Feed                        │    │
│  │ • New complaint from Ahmed Hassan           │    │
│  │ • Water outage in Zone A                    │    │
│  │ • Payment received: 500 SR                  │    │
│  └─────────────────────────────────────────────┘    │
│                                                       │
└─────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Design

- **Desktop:** Full 4-column layout
- **Tablet:** 2-column layout
- **Mobile:** Single column, stacked

---

## 🧪 Testing Checklist

### Admin Actions
- [ ] Create outage in Zone A
- [ ] See outage in active list
- [ ] Resolve outage
- [ ] See outage removed
- [ ] Update complaint status
- [ ] Generate bill
- [ ] Record payment
- [ ] See bill status change

### Customer Experience
- [ ] Login as customer
- [ ] See outage notification
- [ ] See complaint status update
- [ ] See new bill
- [ ] See payment confirmation
- [ ] Verify data isolation (no other customer data visible)

### System Behavior
- [ ] System health fluctuates
- [ ] Notifications appear in real-time
- [ ] Charts update dynamically
- [ ] Activity feed updates
- [ ] No page refresh needed

---

## 🔍 Debugging

### Check System State
```typescript
// In browser console
const { state } = useSystem();
console.log(state);
```

### Monitor Notifications
```typescript
// See all notifications
console.log(state.notifications);

// See customer-specific notifications
console.log(state.notifications.filter(n => n.targetMeter === 'MTR-88921'));
```

### Verify Data Isolation
```typescript
// Check customer complaints
const customerComplaints = state.complaints.filter(c => c.meterNumber === 'MTR-88921');
console.log(customerComplaints);
```

---

## 🚀 Performance Tips

1. **Use useCallback** for event handlers
2. **Memoize selectors** for filtered data
3. **Lazy load charts** for large datasets
4. **Debounce updates** if needed
5. **Monitor re-renders** in React DevTools

---

## 📚 Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│                   React App                         │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │         useSystem Hook (State)               │  │
│  │  ┌────────────────────────────────────────┐ │  │
│  │  │ customers, complaints, bills, payments │ │  │
│  │  │ outages, notifications, systemHealth   │ │  │
│  │  └────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────┘  │
│           ↓                              ↓          │
│  ┌──────────────────┐      ┌──────────────────┐   │
│  │  Admin Pages     │      │ Customer Pages   │   │
│  │ (Full Access)    │      │ (Filtered Data)  │   │
│  │                  │      │                  │   │
│  │ • Control Center │      │ • Dashboard      │   │
│  │ • Dashboard      │      │ • Bills          │   │
│  │ • Operations     │      │ • Complaints     │   │
│  │ • Analytics      │      │ • Payments       │   │
│  └──────────────────┘      └──────────────────┘   │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## 🎯 Key Takeaways

1. **No Backend Required** - Pure frontend simulation
2. **Real-Time Updates** - Admin actions affect customers instantly
3. **Data Isolation** - Multi-tenant system with proper filtering
4. **Event-Driven** - Notifications propagate through system
5. **Enterprise UI** - SCADA-style dashboard for professionals
6. **Fully Functional** - Complete demo-ready system

---

## 📞 Support

For issues or questions:
1. Check `SMART_UTILITY_UPGRADE.md` for detailed documentation
2. Review `src/hooks/useSystem.ts` for implementation details
3. Check browser console for errors
4. Verify data isolation with filtering examples above

---

**Happy Building! 🚀**

---

**Last Updated:** May 2026
**Version:** 2.0.0
