// User and Authentication Types
export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: 'customer' | 'admin' | 'operator'
  avatar?: string
  createdAt: string
}

// Customer Account Types
export interface CustomerAccount {
  id: string
  accountNumber: string
  customerName: string
  email: string
  phone: string
  address: string
  connectionDate: string
  meterNumber: string
  status: 'active' | 'inactive' | 'suspended'
  balance: number
  lastPaymentDate: string
}

// Billing Types
export interface Bill {
  id: string
  billNumber: string
  accountId: string
  billingPeriod: string
  issueDate: string
  dueDate: string
  amount: number
  paidAmount: number
  status: 'pending' | 'paid' | 'overdue'
  consumption: number
}

export interface Payment {
  id: string
  billId: string
  amount: number
  paymentMethod: 'card' | 'bank_transfer' | 'cash' | 'check'
  transactionId: string
  paymentDate: string
  status: 'completed' | 'pending' | 'failed'
}

// Water Operations Types
export interface Reservoir {
  id: string
  name: string
  capacity: number
  currentLevel: number
  location: string
  lastUpdated: string
}

export interface Pipeline {
  id: string
  name: string
  length: number
  diameter: number
  material: string
  installationDate: string
  status: 'operational' | 'maintenance' | 'damaged'
  lastInspection: string
}

export interface WaterAsset {
  id: string
  name: string
  type: 'pump' | 'valve' | 'meter' | 'tank' | 'pipe'
  location: string
  installationDate: string
  status: 'operational' | 'maintenance' | 'faulty'
  lastMaintenance: string
}

// Maintenance and Work Order Types
export interface MaintenanceTask {
  id: string
  title: string
  description: string
  assetId: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  assignedTo: string
  dueDate: string
  createdDate: string
  completedDate?: string
}

export interface WorkOrder {
  id: string
  orderNumber: string
  type: 'maintenance' | 'repair' | 'inspection' | 'installation'
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled'
  assignedTo: string
  location: string
  createdDate: string
  targetDate: string
  completedDate?: string
  estimatedCost: number
  actualCost?: number
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'error' | 'success'
  read: boolean
  createdAt: string
  actionUrl?: string
}

// Report Types
export interface WaterReport {
  id: string
  title: string
  type: 'consumption' | 'quality' | 'incident' | 'maintenance'
  description: string
  reportDate: string
  status: 'draft' | 'published' | 'archived'
  author: string
}

export interface IncidentReport {
  id: string
  reportNumber: string
  type: 'pipe_burst' | 'leakage' | 'contamination' | 'outage' | 'other'
  location: string
  description: string
  reportedDate: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  severity: 'low' | 'medium' | 'high' | 'critical'
  assignedTo?: string
  resolvedDate?: string
}

// Analytics Types
export interface ConsumptionData {
  date: string
  consumption: number
  average: number
}

export interface RevenueData {
  month: string
  revenue: number
  collected: number
  outstanding: number
}

export interface KPIMetric {
  label: string
  value: number | string
  change: number
  unit: string
  trend: 'up' | 'down' | 'stable'
}

// Dashboard Types
export interface DashboardStats {
  totalCustomers: number
  activeConnections: number
  totalRevenue: number
  outstandingBills: number
  waterProduction: number
  systemEfficiency: number
  maintenanceTickets: number
  operationalAssets: number
}

// Service Request Types
export interface ServiceRequest {
  id: string
  requestNumber: string
  type: 'new_connection' | 'disconnection' | 'meter_replacement' | 'repair' | 'other'
  status: 'pending' | 'approved' | 'in_progress' | 'completed' | 'rejected'
  customerName: string
  email: string
  phone: string
  address: string
  description: string
  requestDate: string
  targetDate: string
  completedDate?: string
  notes?: string
}

// News and Announcement Types
export interface NewsItem {
  id: string
  title: string
  content: string
  category: 'announcement' | 'maintenance' | 'emergency' | 'update'
  publishedDate: string
  author: string
  featured: boolean
  imageUrl?: string
}

// FAQ Types
export interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
  helpful: number
}

// Integration Types
export interface SystemIntegration {
  id: string
  name: string
  type: 'billing' | 'gis' | 'scada' | 'api' | 'database'
  status: 'connected' | 'disconnected' | 'error'
  lastSync: string
  syncStatus: 'success' | 'pending' | 'failed'
}

// Complaint Types
export interface Complaint {
  id: string
  meterNumber: string
  customerName: string
  phone: string
  complaintType: 'water_leakage' | 'no_water_supply' | 'billing_issue' | 'meter_fault' | 'pipe_burst' | 'low_pressure'
  description: string
  status: 'pending' | 'in_progress' | 'resolved'
  createdAt: string
  resolvedAt?: string
  priority: 'low' | 'medium' | 'high' | 'critical'
}

// Customer Login Session
export interface CustomerSession {
  id: string
  meterNumber: string
  customerName: string
  email: string
  phone: string
  address: string
  accountNumber: string
  status: 'active' | 'inactive' | 'suspended'
  balance: number
}

// Extended Customer for System
export interface Customer extends CustomerSession {
  zone: string
  connectionDate: string
  lastPaymentDate: string
}

// System Outage
export interface Outage {
  id: string
  zone: string
  reason: string
  status: 'active' | 'resolved'
  startTime: string
  estimatedDuration: number
  resolvedAt?: string
  affectedCustomers: number
}

// System Notification
export interface SystemNotification {
  id: string
  type: 'complaint' | 'complaint_update' | 'outage' | 'outage_resolved' | 'bill' | 'payment' | 'maintenance' | 'system'
  title: string
  message: string
  severity: 'info' | 'warning' | 'critical' | 'success'
  targetMeter: string
  targetZone: string
  read: boolean
  createdAt: string
}

// Extended Bill with meterNumber
export interface BillExtended extends Bill {
  meterNumber: string
}

// Extended Complaint with zone
export interface ComplaintExtended extends Complaint {
  zone?: string
  updatedAt?: string
}

// Extended Maintenance Task
export interface MaintenanceTaskExtended extends MaintenanceTask {
  zone: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
}
