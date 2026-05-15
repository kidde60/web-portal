import {
  CustomerAccount,
  Bill,
  Payment,
  Reservoir,
  Pipeline,
  WaterAsset,
  MaintenanceTask,
  WorkOrder,
  Notification,
  NewsItem,
  IncidentReport,
  ConsumptionData,
  RevenueData,
  DashboardStats,
  ServiceRequest,
  FAQItem,
  SystemIntegration,
} from '../types'

// Mock Customer Accounts
export const mockCustomerAccounts: CustomerAccount[] = [
  {
    id: '1',
    accountNumber: 'BOR-2024-001',
    customerName: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, City, State 12345',
    connectionDate: '2022-03-15',
    meterNumber: 'MTR-001-2024',
    status: 'active',
    balance: 150.50,
    lastPaymentDate: '2024-01-15',
  },
  {
    id: '2',
    accountNumber: 'BOR-2024-002',
    customerName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 234-5678',
    address: '456 Oak Avenue, City, State 12345',
    connectionDate: '2021-07-22',
    meterNumber: 'MTR-002-2024',
    status: 'active',
    balance: 0,
    lastPaymentDate: '2024-02-10',
  },
  {
    id: '3',
    accountNumber: 'BOR-2024-003',
    customerName: 'Michael Chen',
    email: 'mchen@email.com',
    phone: '+1 (555) 345-6789',
    address: '789 Pine Road, City, State 12345',
    connectionDate: '2023-01-10',
    meterNumber: 'MTR-003-2024',
    status: 'active',
    balance: 320.75,
    lastPaymentDate: '2024-01-20',
  },
]

// Mock Bills
export const mockBills: Bill[] = [
  {
    id: '1',
    billNumber: 'BILL-2024-001',
    accountId: '1',
    billingPeriod: 'January 2024',
    issueDate: '2024-01-01',
    dueDate: '2024-01-31',
    amount: 125.50,
    paidAmount: 0,
    status: 'pending',
    consumption: 45,
  },
  {
    id: '2',
    billNumber: 'BILL-2024-002',
    accountId: '1',
    billingPeriod: 'February 2024',
    issueDate: '2024-02-01',
    dueDate: '2024-02-29',
    amount: 132.75,
    paidAmount: 132.75,
    status: 'paid',
    consumption: 48,
  },
  {
    id: '3',
    billNumber: 'BILL-2024-003',
    accountId: '2',
    billingPeriod: 'February 2024',
    issueDate: '2024-02-01',
    dueDate: '2024-02-29',
    amount: 98.25,
    paidAmount: 98.25,
    status: 'paid',
    consumption: 35,
  },
]

// Mock Payments
export const mockPayments: Payment[] = [
  {
    id: '1',
    billId: '2',
    amount: 132.75,
    paymentMethod: 'card',
    transactionId: 'TXN-2024-001',
    paymentDate: '2024-02-10',
    status: 'completed',
  },
  {
    id: '2',
    billId: '3',
    amount: 98.25,
    paymentMethod: 'bank_transfer',
    transactionId: 'TXN-2024-002',
    paymentDate: '2024-02-15',
    status: 'completed',
  },
]

// Mock Reservoirs
export const mockReservoirs: Reservoir[] = [
  {
    id: '1',
    name: 'North Reservoir',
    capacity: 50000,
    currentLevel: 42500,
    location: 'North District',
    lastUpdated: '2024-02-20T14:30:00Z',
  },
  {
    id: '2',
    name: 'Central Reservoir',
    capacity: 75000,
    currentLevel: 68250,
    location: 'Central District',
    lastUpdated: '2024-02-20T14:30:00Z',
  },
  {
    id: '3',
    name: 'South Reservoir',
    capacity: 60000,
    currentLevel: 54000,
    location: 'South District',
    lastUpdated: '2024-02-20T14:30:00Z',
  },
]

// Mock Pipelines
export const mockPipelines: Pipeline[] = [
  {
    id: '1',
    name: 'Main Distribution Line A',
    length: 15.5,
    diameter: 600,
    material: 'Ductile Iron',
    installationDate: '2015-06-10',
    status: 'operational',
    lastInspection: '2024-01-15',
  },
  {
    id: '2',
    name: 'Secondary Distribution Line B',
    length: 12.3,
    diameter: 400,
    material: 'PVC',
    installationDate: '2018-03-20',
    status: 'operational',
    lastInspection: '2024-02-01',
  },
  {
    id: '3',
    name: 'Transmission Line C',
    length: 25.8,
    diameter: 800,
    material: 'Concrete',
    installationDate: '2012-11-05',
    status: 'maintenance',
    lastInspection: '2024-02-10',
  },
]

// Mock Water Assets
export const mockWaterAssets: WaterAsset[] = [
  {
    id: '1',
    name: 'Pump Station 1',
    type: 'pump',
    location: 'North District',
    installationDate: '2016-05-12',
    status: 'operational',
    lastMaintenance: '2024-01-20',
  },
  {
    id: '2',
    name: 'Valve Control 2A',
    type: 'valve',
    location: 'Central District',
    installationDate: '2017-08-30',
    status: 'operational',
    lastMaintenance: '2024-02-05',
  },
  {
    id: '3',
    name: 'Water Quality Meter 3',
    type: 'meter',
    location: 'South District',
    installationDate: '2019-02-14',
    status: 'faulty',
    lastMaintenance: '2023-12-10',
  },
]

// Mock Maintenance Tasks
export const mockMaintenanceTasks: MaintenanceTask[] = [
  {
    id: '1',
    title: 'Pump Station 1 Inspection',
    description: 'Routine inspection and maintenance of pump station',
    assetId: '1',
    priority: 'medium',
    status: 'in_progress',
    assignedTo: 'John Operator',
    dueDate: '2024-02-25',
    createdDate: '2024-02-15',
  },
  {
    id: '2',
    title: 'Water Quality Meter 3 Repair',
    description: 'Repair faulty water quality meter',
    assetId: '3',
    priority: 'high',
    status: 'pending',
    assignedTo: 'Sarah Technician',
    dueDate: '2024-02-22',
    createdDate: '2024-02-18',
  },
]

// Mock Work Orders
export const mockWorkOrders: WorkOrder[] = [
  {
    id: '1',
    orderNumber: 'WO-2024-001',
    type: 'maintenance',
    description: 'Routine pipeline inspection',
    priority: 'medium',
    status: 'in_progress',
    assignedTo: 'Mike Johnson',
    location: 'Main Distribution Line A',
    createdDate: '2024-02-15',
    targetDate: '2024-02-25',
    estimatedCost: 1500,
  },
  {
    id: '2',
    orderNumber: 'WO-2024-002',
    type: 'repair',
    description: 'Fix water leak on secondary line',
    priority: 'high',
    status: 'pending',
    assignedTo: 'Tom Davis',
    location: 'Secondary Distribution Line B',
    createdDate: '2024-02-18',
    targetDate: '2024-02-20',
    estimatedCost: 2500,
  },
]

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Scheduled Maintenance',
    message: 'Water supply will be interrupted on Feb 25 from 2 AM to 6 AM for maintenance',
    type: 'warning',
    read: false,
    createdAt: '2024-02-20T10:30:00Z',
  },
  {
    id: '2',
    title: 'Bill Payment Received',
    message: 'Your payment of $132.75 has been received and processed',
    type: 'success',
    read: true,
    createdAt: '2024-02-15T14:20:00Z',
  },
  {
    id: '3',
    title: 'Water Quality Alert',
    message: 'Water quality parameters are within normal range',
    type: 'info',
    read: true,
    createdAt: '2024-02-18T09:15:00Z',
  },
]

// Mock News Items
export const mockNewsItems: NewsItem[] = [
  {
    id: '1',
    title: 'New Smart Meter Installation Program Launched',
    content: 'BOR Water Utility is rolling out advanced smart meters across all districts to improve water management and customer service.',
    category: 'announcement',
    publishedDate: '2024-02-18',
    author: 'Communications Team',
    featured: true,
  },
  {
    id: '2',
    title: 'Scheduled Maintenance Notice',
    content: 'Routine maintenance will be performed on February 25, 2024. Water supply may be interrupted between 2 AM and 6 AM.',
    category: 'maintenance',
    publishedDate: '2024-02-15',
    author: 'Operations Team',
    featured: true,
  },
  {
    id: '3',
    title: 'Water Conservation Tips for Summer',
    content: 'Learn how to reduce your water consumption and save money during the hot summer months.',
    category: 'update',
    publishedDate: '2024-02-10',
    author: 'Customer Service',
    featured: false,
  },
]

// Mock Incident Reports
export const mockIncidentReports: IncidentReport[] = [
  {
    id: '1',
    reportNumber: 'INC-2024-001',
    type: 'pipe_burst',
    location: 'Main Street, North District',
    description: 'Water main burst detected, affecting 250 customers',
    reportedDate: '2024-02-19',
    status: 'in_progress',
    severity: 'critical',
    assignedTo: 'Emergency Response Team',
  },
  {
    id: '2',
    reportNumber: 'INC-2024-002',
    type: 'leakage',
    location: 'Oak Avenue, Central District',
    description: 'Minor water leakage from secondary pipeline',
    reportedDate: '2024-02-17',
    status: 'resolved',
    severity: 'medium',
    assignedTo: 'Maintenance Team',
    resolvedDate: '2024-02-18',
  },
]

// Mock Consumption Data
export const mockConsumptionData: ConsumptionData[] = [
  { date: 'Jan 1', consumption: 4200, average: 4000 },
  { date: 'Jan 8', consumption: 4500, average: 4100 },
  { date: 'Jan 15', consumption: 4100, average: 4050 },
  { date: 'Jan 22', consumption: 4800, average: 4200 },
  { date: 'Jan 29', consumption: 4300, average: 4150 },
  { date: 'Feb 5', consumption: 4600, average: 4250 },
  { date: 'Feb 12', consumption: 4400, average: 4300 },
  { date: 'Feb 19', consumption: 4700, average: 4350 },
]

// Mock Revenue Data
export const mockRevenueData: RevenueData[] = [
  { month: 'Jan', revenue: 125000, collected: 98000, outstanding: 27000 },
  { month: 'Feb', revenue: 132000, collected: 110000, outstanding: 22000 },
  { month: 'Mar', revenue: 128000, collected: 105000, outstanding: 23000 },
  { month: 'Apr', revenue: 135000, collected: 115000, outstanding: 20000 },
  { month: 'May', revenue: 142000, collected: 125000, outstanding: 17000 },
  { month: 'Jun', revenue: 148000, collected: 135000, outstanding: 13000 },
]

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalCustomers: 15420,
  activeConnections: 14850,
  totalRevenue: 2850000,
  outstandingBills: 285000,
  waterProduction: 125000,
  systemEfficiency: 94.5,
  maintenanceTickets: 12,
  operationalAssets: 342,
}

// Mock Service Requests
export const mockServiceRequests: ServiceRequest[] = [
  {
    id: '1',
    requestNumber: 'SR-2024-001',
    type: 'new_connection',
    status: 'in_progress',
    customerName: 'David Wilson',
    email: 'david.w@email.com',
    phone: '+1 (555) 456-7890',
    address: '321 Elm Street, City, State 12345',
    description: 'New water connection for residential property',
    requestDate: '2024-02-15',
    targetDate: '2024-02-28',
  },
  {
    id: '2',
    requestNumber: 'SR-2024-002',
    type: 'meter_replacement',
    status: 'pending',
    customerName: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    phone: '+1 (555) 567-8901',
    address: '654 Maple Drive, City, State 12345',
    description: 'Replace old water meter with smart meter',
    requestDate: '2024-02-18',
    targetDate: '2024-03-05',
  },
]

// Mock FAQ Items
export const mockFAQItems: FAQItem[] = [
  {
    id: '1',
    question: 'How do I check my water bill?',
    answer: 'You can check your water bill by logging into your customer portal account. Your bill is available online within 3 days of the billing date.',
    category: 'Billing',
    helpful: 245,
  },
  {
    id: '2',
    question: 'What should I do if I have a water leak?',
    answer: 'If you notice a water leak, please contact our emergency hotline immediately at 1-800-WATER-911. Our team will respond within 2 hours.',
    category: 'Emergency',
    helpful: 189,
  },
  {
    id: '3',
    question: 'How can I apply for a new water connection?',
    answer: 'You can apply for a new connection through our online service request portal or by visiting our office. Processing typically takes 5-7 business days.',
    category: 'Services',
    helpful: 156,
  },
]

// Mock System Integrations
export const mockSystemIntegrations: SystemIntegration[] = [
  {
    id: '1',
    name: 'Billing System',
    type: 'billing',
    status: 'connected',
    lastSync: '2024-02-20T14:30:00Z',
    syncStatus: 'success',
  },
  {
    id: '2',
    name: 'GIS Mapping',
    type: 'gis',
    status: 'connected',
    lastSync: '2024-02-20T12:15:00Z',
    syncStatus: 'success',
  },
  {
    id: '3',
    name: 'SCADA System',
    type: 'scada',
    status: 'connected',
    lastSync: '2024-02-20T14:45:00Z',
    syncStatus: 'success',
  },
  {
    id: '4',
    name: 'Customer Database',
    type: 'database',
    status: 'connected',
    lastSync: '2024-02-20T14:00:00Z',
    syncStatus: 'pending',
  },
]
