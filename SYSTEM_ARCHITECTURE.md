# BOR Water Utility - System Architecture Diagram

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        React Application (v2.0)                         │
│                    Smart Utility Simulation System                       │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
            ┌───────▼────────┐  ┌──▼──────────┐  ┌─▼──────────────┐
            │  useSystem     │  │  Customer   │  │  Admin Pages   │
            │  Hook (Core)   │  │  Auth       │  │  (Full Access) │
            │                │  │  Context    │  │                │
            │ • State        │  │             │  │ • Control      │
            │ • Methods      │  │ • Login     │  │   Center       │
            │ • Events       │  │ • Session   │  │ • Dashboard    │
            │ • Filters      │  │ • Logout    │  │ • Operations   │
            └────────────────┘  └─────────────┘  └────────────────┘
                    │                                      │
                    │                                      │
            ┌───────▼──────────────────────────────────────▼────────┐
            │              System State (useSystem)                  │
            ├─────────────────────────────────────────────────────┤
            │                                                       │
            │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
            │  │  Customers   │  │  Complaints  │  │   Bills    │ │
            │  │              │  │              │  │            │ │
            │  │ • 100+ items │  │ • 10+ items  │  │ • 9+ items │ │
            │  │ • Zones      │  │ • Status     │  │ • Status   │ │
            │  │ • Meters     │  │ • Priority   │  │ • Amount   │ │
            │  │ • Balance    │  │ • Type       │  │ • Paid     │ │
            │  └──────────────┘  └──────────────┘  └────────────┘ │
            │                                                       │
            │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
            │  │  Payments    │  │   Outages    │  │Maintenance│ │
            │  │              │  │              │  │            │ │
            │  │ • 4+ items   │  │ • Dynamic    │  │ • Tasks    │ │
            │  │ • Amount     │  │ • Zone-based │  │ • Status   │ │
            │  │ • Method     │  │ • Status     │  │ • Zone     │ │
            │  │ • Status     │  │ • Duration   │  │ • Priority │ │
            │  └──────────────┘  └──────────────┘  └────────────┘ │
            │                                                       │
            │  ┌──────────────────────────────────────────────────┐│
            │  │         Notifications (Real-Time)                ││
            │  │                                                  ││
            │  │ • 8 types (complaint, outage, bill, payment...) ││
            │  │ • 4 severity levels (critical, warning, info...) ││
            │  │ • Zone-based filtering                          ││
            │  │ • Meter-based filtering                         ││
            │  │ • Auto-generated on events                      ││
            │  └──────────────────────────────────────────────────┘│
            │                                                       │
            │  ┌──────────────────────────────────────────────────┐│
            │  │         System Health (0-100%)                   ││
            │  │                                                  ││
            │  │ • Real-time monitoring                          ││
            │  │ • Fluctuates every 15 seconds                   ││
            │  │ • Decreases on outages (-15%)                   ││
            │  │ • Increases on resolution (+15%)                ││
            │  └──────────────────────────────────────────────────┘│
            │                                                       │
            └───────────────────────────────────────────────────────┘
                    │                                      │
                    │                                      │
        ┌───────────▼──────────────┐      ┌───────────────▼──────┐
        │   Customer Pages         │      │   Admin Pages        │
        │   (Filtered Data)        │      │   (Full Access)      │
        │                          │      │                      │
        │ • Dashboard              │      │ • Control Center     │
        │ • Bills                  │      │ • Dashboard          │
        │ • Complaints             │      │ • Water Operations   │
        │ • Payments               │      │ • Asset Management   │
        │ • Water Usage            │      │ • Workflow Center    │
        │ • Submit Complaint       │      │ • Analytics          │
        │                          │      │ • Reports            │
        │ Data Isolation:          │      │ • Integrations       │
        │ • Own meter only         │      │ • Customers          │
        │ • Own complaints         │      │ • Notifications      │
        │ • Own bills              │      │ • Settings           │
        │ • Own payments           │      │                      │
        │ • Zone outages           │      │ Actions:             │
        │ • Own notifications      │      │ • Create outage      │
        │                          │      │ • Resolve outage     │
        │                          │      │ • Update complaint   │
        │                          │      │ • Generate bill      │
        │                          │      │ • Record payment     │
        └──────────────────────────┘      └──────────────────────┘
```

---

## 🔄 Event Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     Admin Action Triggered                       │
│                  (Control Center Button Click)                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  useSystem      │
                    │  Method Called  │
                    │                 │
                    │ • createOutage()│
                    │ • recordPayment()
                    │ • etc.          │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  System State   │
                    │  Updated        │
                    │                 │
                    │ • Add outage    │
                    │ • Update bill   │
                    │ • etc.          │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Notifications   │
                    │ Generated       │
                    │                 │
                    │ • Create notif  │
                    │ • Set severity  │
                    │ • Set target    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Notification    │
                    │ Filtering       │
                    │                 │
                    │ • By meter      │
                    │ • By zone       │
                    │ • By type       │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Customer UI     │
                    │ Updates         │
                    │                 │
                    │ • Show notif    │
                    │ • Update data   │
                    │ • Refresh view  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Real-Time       │
                    │ Experience      │
                    │                 │
                    │ ✓ Instant       │
                    │ ✓ No refresh    │
                    │ ✓ Seamless      │
                    └─────────────────┘
```

---

## 🎯 Data Isolation Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                    System State (All Data)                       │
│                                                                  │
│  Customers: [100+]  Complaints: [10+]  Bills: [9+]  Payments: [4+]
│  Outages: [dynamic] Notifications: [real-time]                  │
└──────────────────────────────────────────────────────────────────┘
                             │
                ┌────────────┼────────────┐
                │            │            │
        ┌───────▼────────┐  ┌─▼──────────┐  ┌──────────────┐
        │ Admin Access   │  │ Customer   │  │ Customer     │
        │ (Full)         │  │ MTR-88921  │  │ MTR-88922    │
        │                │  │ (Filtered) │  │ (Filtered)   │
        │ • All data     │  │            │  │              │
        │ • No filter    │  │ • Own data │  │ • Own data   │
        │ • Full control │  │ • Own zone │  │ • Own zone   │
        │                │  │ • Own notif│  │ • Own notif  │
        └────────────────┘  └────────────┘  └──────────────┘
                │                  │              │
                │                  │              │
        ┌───────▼──────────────────▼──────────────▼────────┐
        │         Filtering Logic (useSystem)              │
        │                                                  │
        │ getCustomerComplaints(meterNumber)              │
        │   → complaints.filter(c =>                       │
        │       c.meterNumber === meterNumber)             │
        │                                                  │
        │ getCustomerBills(meterNumber)                   │
        │   → bills.filter(b =>                            │
        │       b.meterNumber === meterNumber)             │
        │                                                  │
        │ getCustomerNotifications(meterNumber)           │
        │   → notifications.filter(n =>                    │
        │       n.targetMeter === meterNumber ||           │
        │       n.targetZone === customer.zone)            │
        │                                                  │
        │ getZoneOutages(zone)                            │
        │   → outages.filter(o =>                          │
        │       o.zone === zone &&                         │
        │       o.status === 'active')                     │
        └──────────────────────────────────────────────────┘
```

---

## 🌐 Zone-Based Operations

```
┌─────────────────────────────────────────────────────────────────┐
│                    5 Zones (Zone A - E)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Zone A     │  │   Zone B     │  │   Zone C     │  ...     │
│  │              │  │              │  │              │          │
│  │ Customers:   │  │ Customers:   │  │ Customers:   │          │
│  │ • MTR-88921  │  │ • MTR-88923  │  │ • MTR-88925  │          │
│  │ • MTR-88924  │  │ • MTR-88926  │  │ • MTR-88927  │          │
│  │ • MTR-88928  │  │ • MTR-88929  │  │ • MTR-88930  │          │
│  │              │  │              │  │              │          │
│  │ Outages:     │  │ Outages:     │  │ Outages:     │          │
│  │ • Active: 1  │  │ • Active: 0  │  │ • Active: 2  │          │
│  │              │  │              │  │              │          │
│  │ Maintenance: │  │ Maintenance: │  │ Maintenance: │          │
│  │ • Tasks: 3   │  │ • Tasks: 1   │  │ • Tasks: 2   │          │
│  │              │  │              │  │              │          │
│  │ Notifications│  │ Notifications│  │ Notifications│          │
│  │ • To Zone A  │  │ • To Zone B  │  │ • To Zone C  │          │
│  │   customers  │  │   customers  │  │   customers  │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │ Zone Operations │
                    │                 │
                    │ • Create outage │
                    │ • Resolve outage│
                    │ • Schedule maint│
                    │ • Monitor health│
                    │ • Notify zone   │
                    └─────────────────┘
```

---

## 📊 Control Center Tabs Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                   Live Operations Control Center                 │
│                        /admin/control-center                     │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  [Overview] [Complaints] [Outages] [Billing]                    │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ OVERVIEW TAB                                               │ │
│  │                                                            │ │
│  │ ┌──────────┬──────────┬──────────┬──────────┐            │ │
│  │ │Customers │ Active   │ Pending  │Outstanding│            │ │
│  │ │   100    │   95     │   12     │    8     │            │ │
│  │ └──────────┴──────────┴──────────┴──────────┘            │ │
│  │                                                            │ │
│  │ ┌─────────────────────┬─────────────────────┐            │ │
│  │ │ Complaints by Type  │ Bills by Status     │            │ │
│  │ │ (Pie Chart)         │ (Bar Chart)         │            │ │
│  │ └─────────────────────┴─────────────────────┘            │ │
│  │                                                            │ │
│  │ ┌──────────────────────────────────────────┐            │ │
│  │ │ Zone Distribution (Bar Chart)            │            │ │
│  │ └──────────────────────────────────────────┘            │ │
│  │                                                            │ │
│  │ ┌──────────────────────────────────────────┐            │ │
│  │ │ Recent Activity Feed (Real-Time)         │            │ │
│  │ │ • New complaint from Ahmed Hassan        │            │ │
│  │ │ • Water outage in Zone A                 │            │ │
│  │ │ • Payment received: 500 SR               │            │ │
│  │ └──────────────────────────────────────────┘            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ COMPLAINTS TAB                                             │ │
│  │                                                            │ │
│  │ ┌──────────────────────────────────────────┐            │ │
│  │ │ Complaint Queue                          │            │ │
│  │ │ • Customer: Ahmed Hassan                 │            │ │
│  │ │   Type: Water Leakage                    │            │ │
│  │ │   Status: Pending [ASSIGN]               │            │ │
│  │ │                                          │            │ │
│  │ │ • Customer: Fatima Al-Rashid             │            │ │
│  │ │   Type: Meter Fault                      │            │ │
│  │ │   Status: In Progress                    │            │ │
│  │ └──────────────────────────────────────────┘            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ OUTAGES TAB                                                │ │
│  │                                                            │ │
│  │ Zone Selector: [Zone A ▼]                                │ │
│  │ [Create Outage] [Resolve Outage]                         │ │
│  │                                                            │ │
│  │ Active Outages:                                          │ │
│  │ • Zone A - Scheduled maintenance                         │ │
│  │   Duration: 2h | Affected: 50 customers                 │ │
│  │                                                            │ │
│  │ • Zone C - Emergency repair                             │ │
│  │   Duration: 1h | Affected: 30 customers                 │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ BILLING TAB                                                │ │
│  │                                                            │ │
│  │ [Generate Bill] [Record Payment]                         │ │
│  │                                                            │ │
│  │ Outstanding Bills: 8 | Total: 3,500 SR                  │ │
│  │ Recent Payments: 4 | Total: 2,000 SR                    │ │
│  │                                                            │ │
│  │ Recent Bills:                                            │ │
│  │ • BIL-2024-001 | 450 SR | Paid ✓                       │ │
│  │ • BIL-2024-002 | 520 SR | Pending                      │ │
│  │ • BIL-2024-003 | 480 SR | Overdue                      │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🔌 Component Integration

```
┌─────────────────────────────────────────────────────────────────┐
│                      App.tsx (Router)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ CustomerAuthProvider (Context)                           │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ Routes                                             │ │  │
│  │  │                                                    │ │  │
│  │  │ ┌──────────────────┐      ┌──────────────────┐   │ │  │
│  │  │ │ Public Routes    │      │ Admin Routes     │   │ │  │
│  │  │ │                  │      │                  │   │ │  │
│  │  │ │ • HomePage       │      │ • DashboardPage  │   │ │  │
│  │  │ │ • AboutPage      │      │ • ControlCenter  │   │ │  │
│  │  │ │ • ServicesPage   │      │ • Operations     │   │ │  │
│  │  │ │ • etc.           │      │ • Analytics      │   │ │  │
│  │  │ └──────────────────┘      └──────────────────┘   │ │  │
│  │  │                                                    │ │  │
│  │  │ ┌──────────────────┐      ┌──────────────────┐   │ │  │
│  │  │ │ Auth Routes      │      │ Customer Routes  │   │ │  │
│  │  │ │                  │      │                  │   │ │  │
│  │  │ │ • LoginPage      │      │ • LoginPage      │   │ │  │
│  │  │ │ • RegisterPage   │      │ • DashboardPage  │   │ │  │
│  │  │ │ • ForgotPassword │      │ • BillsPage      │   │ │  │
│  │  │ └──────────────────┘      │ • PaymentsPage   │   │ │  │
│  │  │                            │ • ComplaintsPage │   │ │  │
│  │  │                            │ • UsagePage      │   │ │  │
│  │  │                            │ • SubmitComplaint│   │ │  │
│  │  │                            └──────────────────┘   │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ Shared Components                                  │ │  │
│  │  │                                                    │ │  │
│  │  │ • Button                                          │ │  │
│  │  │ • Card                                            │ │  │
│  │  │ • Navbar                                          │ │  │
│  │  │ • Footer                                          │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ Hooks                                              │ │  │
│  │  │                                                    │ │  │
│  │  │ • useSystem (Core State Management)               │ │  │
│  │  │ • useCustomerAuth (Customer Authentication)       │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ Mock Data                                          │ │  │
│  │  │                                                    │ │  │
│  │  │ • mockCustomers (100+)                            │ │  │
│  │  │ • mockComplaints (10+)                            │ │  │
│  │  │ • mockBills (9+)                                  │ │  │
│  │  │ • mockPayments (4+)                               │ │  │
│  │  │ • mockWaterUsageData (15 days)                    │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Security & Isolation Layers

```
┌──────────────────────────────────────────────────────────────┐
│                   Security Layers                            │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Layer 1: Authentication                                     │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ • Customer Login (Meter Number)                        │ │
│ │ • Session Storage (localStorage)                       │ │
│ │ • Admin Login (Separate)                               │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ Layer 2: Authorization                                      │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ • Admin: Full access to all data                       │ │
│ │ • Customer: Filtered data only                         │ │
│ │ • Public: Limited public pages                         │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ Layer 3: Data Filtering                                     │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ • By Meter Number (customer data)                      │ │
│ │ • By Zone (outage notifications)                       │ │
│ │ • By Type (notification types)                         │ │
│ │ • By Status (complaint/bill status)                    │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ Layer 4: UI-Level Protection                                │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ • Route Guards (check authentication)                  │ │
│ │ • Conditional Rendering (based on role)                │ │
│ │ • Component-Level Filtering                            │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 📈 Data Flow for Admin Action

```
Admin clicks "Create Outage"
         │
         ▼
ControlCenterPage.handleCreateOutage()
         │
         ▼
useSystem.createOutage(outageData)
         │
         ▼
setState() - Update outages array
         │
         ▼
Generate notifications for affected zone customers
         │
         ▼
setState() - Add notifications
         │
         ▼
Update systemHealth (-15%)
         │
         ▼
setState() - Update systemHealth
         │
         ▼
Components re-render with new state
         │
         ▼
Control Center shows new outage
         │
         ▼
Activity feed updates
         │
         ▼
Customer portal receives notifications
         │
         ▼
Customer sees outage alert
         │
         ▼
Real-time experience complete ✓
```

---

## 🎯 Summary

This architecture provides:

✅ **Separation of Concerns** - Each layer has specific responsibility
✅ **Data Isolation** - Multi-tenant security
✅ **Real-Time Updates** - Event-driven system
✅ **Scalability** - Easy to add new features
✅ **Maintainability** - Clean, modular code
✅ **Performance** - Efficient state management
✅ **Security** - Multiple protection layers
✅ **User Experience** - Seamless interactions

---

**Last Updated:** May 2026
**Version:** 2.0.0
