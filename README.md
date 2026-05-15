# BOR Water Utility - Enterprise Frontend MVP

A modern, enterprise-grade frontend platform for BOR Water Utility built with React, TypeScript, Tailwind CSS, and Vite.

## Project Overview

This is a comprehensive water utility management and customer service platform featuring:

- **Public-Facing Systems**: Customer portal, billing, payments, news, reports
- **Organization-Facing Systems**: Admin dashboard, operations, asset management, analytics
- **Authentication**: Login, register, password recovery
- **Real-time Data**: Mock data simulating live water operations

## Tech Stack

- **Frontend Framework**: React 18.2
- **Language**: TypeScript 5.2
- **Styling**: Tailwind CSS 3.3
- **Build Tool**: Vite 5.0
- **Routing**: React Router 6.20
- **Animations**: Framer Motion 10.16
- **Charts**: Recharts 2.10
- **Icons**: Lucide React 0.294
- **Utilities**: date-fns, clsx

## Project Structure

```
website/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Table.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Chart.tsx
│   │   └── ...
│   ├── layouts/              # Layout components
│   │   ├── PublicLayout.tsx
│   │   └── AdminLayout.tsx
│   ├── pages/                # Page components
│   │   ├── public/           # Public-facing pages
│   │   │   ├── HomePage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   ├── ServicesPage.tsx
│   │   │   ├── BillingPage.tsx
│   │   │   ├── PaymentsPage.tsx
│   │   │   ├── CustomerPortalPage.tsx
│   │   │   ├── NewsPage.tsx
│   │   │   ├── ReportsPage.tsx
│   │   │   ├── FAQPage.tsx
│   │   │   └── ContactPage.tsx
│   │   ├── auth/             # Authentication pages
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── ForgotPasswordPage.tsx
│   │   └── admin/            # Admin dashboard pages
│   │       ├── DashboardPage.tsx
│   │       ├── WaterOperationsPage.tsx
│   │       ├── AssetManagementPage.tsx
│   │       ├── WorkflowCenterPage.tsx
│   │       ├── AnalyticsPage.tsx
│   │       ├── AdminReportsPage.tsx
│   │       ├── IntegrationsPage.tsx
│   │       ├── CustomerManagementPage.tsx
│   │       ├── NotificationsPage.tsx
│   │       └── SettingsPage.tsx
│   ├── hooks/                # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useFetch.ts
│   │   └── ...
│   ├── services/             # API and business logic
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   └── ...
│   ├── mock-data/            # Mock data for development
│   │   └── index.ts
│   ├── types/                # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/                # Utility functions
│   │   ├── format.ts
│   │   ├── validation.ts
│   │   └── ...
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── vite.config.ts            # Vite config
├── tailwind.config.js        # Tailwind config
├── postcss.config.js         # PostCSS config
└── README.md                 # This file
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn

### Steps

1. **Navigate to project directory**
```bash
cd website
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## Features

### Public-Facing Systems

#### 1. Real-Time Communication
- Live notification center
- Water supply announcements
- Maintenance updates
- Emergency outage alerts
- Customer support chat
- News and updates feed

#### 2. Self-Service & Account Management
- Customer dashboard
- Water account overview
- Meter readings display
- Consumption tracking
- Profile management
- Service request forms
- Connection applications
- Subscription settings

#### 3. Online Transactions
- Water bill payment interface
- Billing/invoice management
- Transaction history
- Service applications
- Payment confirmation

#### 4. Financial Integration
- Billing dashboard
- Revenue analytics
- Payment statistics
- Outstanding bills tracking
- Customer payment trends

#### 5. Reporting & Feedback
- Water issue reporting
- Pipe burst reporting
- Leakage reporting
- Complaint submission
- Feedback/rating system
- FAQ/help center

### Organization-Facing Systems

#### 1. Operational Control
- Central operations dashboard
- KPI statistics
- Water distribution monitoring
- Reservoir status
- System alerts
- Service outage tracking
- Maintenance monitoring

#### 2. Workflow Automation
- Maintenance task management
- Work order management
- Approval workflows
- Ticket lifecycle
- Status tracking

#### 3. Resource Optimization
- Asset management dashboard
- Pipeline management
- Staff allocation
- Resource utilization
- Equipment monitoring
- Consumption analytics

#### 4. Core Systems Integration
- API integration simulation
- Billing system integration
- GIS integration
- Data synchronization
- System logs viewer
- Integration health monitoring

## Key Pages

### Public Pages
- **Home** - Hero section, statistics, quick links
- **About** - Company mission, vision, values
- **Services** - Service offerings and descriptions
- **Billing** - Billing information and FAQs
- **Payments** - Online payment gateway
- **Customer Portal** - Account management dashboard
- **News** - Updates and announcements
- **Reports** - Public reports and statistics
- **FAQ** - Frequently asked questions
- **Contact** - Contact form and support info

### Authentication Pages
- **Login** - User authentication
- **Register** - New account creation
- **Forgot Password** - Password recovery

### Admin Pages
- **Dashboard** - Overview and KPIs
- **Water Operations** - Operations monitoring
- **Asset Management** - Asset tracking
- **Workflow Center** - Task management
- **Analytics** - Data visualization
- **Reports** - Report generation
- **Integrations** - System integrations
- **Customer Management** - Customer data
- **Notifications** - Alert management
- **Settings** - System configuration

## Component Library

### Core Components
- **Button** - Primary, secondary, outline, ghost, danger variants
- **Card** - Flexible container with hover states
- **Input** - Text input with validation
- **Select** - Dropdown selection
- **Modal** - Dialog component
- **Table** - Data table with sorting/pagination
- **Badge** - Status indicators
- **Navbar** - Navigation header
- **Footer** - Footer section
- **Sidebar** - Navigation sidebar
- **Tabs** - Tab navigation
- **Accordion** - Collapsible sections

### Data Visualization
- **LineChart** - Line graphs
- **BarChart** - Bar charts
- **PieChart** - Pie charts
- **AreaChart** - Area charts
- **KPICard** - Metric cards

### Layout Components
- **PublicLayout** - Public pages layout
- **AdminLayout** - Admin dashboard layout
- **Container** - Max-width wrapper
- **Grid** - Responsive grid system

## Mock Data

The application uses comprehensive mock data for:
- Customer accounts (15,420 total)
- Bills and payments
- Water assets and pipelines
- Maintenance tasks and work orders
- Notifications and news
- Incident reports
- Analytics data
- Service requests
- FAQ items
- System integrations

All mock data is defined in `src/mock-data/index.ts` and can be easily replaced with real API calls.

## Styling

### Tailwind CSS
- Custom color palette (Primary: Blue, Secondary: Teal)
- Responsive design (mobile-first)
- Utility-first approach
- Custom components via @layer

### Color Scheme
- **Primary**: Blue (#0ea5e9)
- **Secondary**: Teal (#14b8a6)
- **Neutral**: Grays
- **Status**: Green (success), Red (danger), Yellow (warning), Blue (info)

## TypeScript

Full TypeScript support with:
- Strict mode enabled
- Comprehensive type definitions
- Interface definitions for all data models
- Type-safe component props

## Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Responsive navigation
- Adaptive layouts
- Touch-friendly interfaces

## Performance

- Code splitting via Vite
- Lazy loading for routes
- Optimized images
- Minimal bundle size
- Fast development server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

### Component Creation
1. Create component in `src/components/`
2. Use TypeScript interfaces for props
3. Follow naming conventions (PascalCase)
4. Export as default
5. Add JSDoc comments

### Page Creation
1. Create page in `src/pages/{category}/`
2. Use layout component
3. Import mock data as needed
4. Implement responsive design
5. Add page title/meta

### Styling
1. Use Tailwind utility classes
2. Create custom components via @layer
3. Avoid inline styles
4. Use CSS variables for theming
5. Maintain consistent spacing

### State Management
- Use React hooks (useState, useEffect)
- Create custom hooks for reusable logic
- Avoid prop drilling with context when needed
- Keep component state local

## Future Enhancements

- Real API integration
- User authentication system
- Real-time notifications
- Advanced analytics
- Mobile app version
- Multi-language support
- Dark mode theme
- Progressive Web App (PWA)
- Accessibility improvements
- Performance optimization

## License

Proprietary - BOR Water Utility

## Support

For support and questions, contact: support@borwater.com

---

**Last Updated**: February 2024
**Version**: 0.0.1
