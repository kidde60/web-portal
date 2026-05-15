import { useState, useEffect, useCallback } from 'react';

export interface SystemData {
  id: string;
  meterNumber?: string;
  zone?: string;
  [key: string]: any;
}

export interface SystemState {
  customers: SystemData[];
  complaints: SystemData[];
  bills: SystemData[];
  payments: SystemData[];
  outages: SystemData[];
  maintenanceTasks: SystemData[];
  notifications: SystemData[];
  systemHealth: number;
  lastUpdate: string;
}

interface UseSystemReturn {
  state: SystemState;
  addComplaint: (complaint: SystemData) => void;
  updateComplaintStatus: (complaintId: string, status: string) => void;
  createOutage: (outage: SystemData) => void;
  resolveOutage: (outageId: string) => void;
  generateBill: (customerId: string, amount: number) => void;
  recordPayment: (billId: string, amount: number) => void;
  addNotification: (notification: SystemData) => void;
  removeNotification: (notificationId: string) => void;
  addMaintenanceTask: (task: SystemData) => void;
  updateMaintenanceTask: (taskId: string, status: string) => void;
  getCustomerData: (meterNumber: string) => SystemData | undefined;
  getCustomerComplaints: (meterNumber: string) => SystemData[];
  getCustomerBills: (meterNumber: string) => SystemData[];
  getCustomerNotifications: (meterNumber: string) => SystemData[];
  getZoneOutages: (zone: string) => SystemData[];
}

const initialState: SystemState = {
  customers: [],
  complaints: [],
  bills: [],
  payments: [],
  outages: [],
  maintenanceTasks: [],
  notifications: [],
  systemHealth: 95,
  lastUpdate: new Date().toISOString(),
};

export const useSystem = (initialCustomers: SystemData[] = []): UseSystemReturn => {
  const [state, setState] = useState<SystemState>({
    ...initialState,
    customers: initialCustomers,
  });

  // Add complaint
  const addComplaint = useCallback((complaint: SystemData) => {
    setState((prev) => ({
      ...prev,
      complaints: [...prev.complaints, complaint],
      notifications: [
        ...prev.notifications,
        {
          id: `notif_${Date.now()}`,
          type: 'complaint',
          title: 'New Complaint Received',
          message: `New complaint from ${complaint.customerName}: ${complaint.complaintType}`,
          severity: complaint.priority || 'warning',
          targetMeter: complaint.meterNumber || '',
          targetZone: complaint.zone || '',
          read: false,
          createdAt: new Date().toISOString(),
        },
      ],
      lastUpdate: new Date().toISOString(),
    }));
  }, []);

  // Update complaint status
  const updateComplaintStatus = useCallback((complaintId: string, status: string) => {
    setState((prev) => {
      const complaint = prev.complaints.find((c) => c.id === complaintId);
      return {
        ...prev,
        complaints: prev.complaints.map((c) =>
          c.id === complaintId ? { ...c, status, updatedAt: new Date().toISOString() } : c
        ),
        notifications: [
          ...prev.notifications,
          {
            id: `notif_${Date.now()}`,
            type: 'complaint_update',
            title: 'Complaint Status Updated',
            message: `Your complaint status has been updated to: ${status}`,
            severity: 'info',
            targetMeter: complaint?.meterNumber || '',
            targetZone: '',
            read: false,
            createdAt: new Date().toISOString(),
          },
        ],
        lastUpdate: new Date().toISOString(),
      };
    });
  }, []);

  // Create outage
  const createOutage = useCallback((outage: SystemData) => {
    setState((prev) => {
      const affectedCustomers = prev.customers.filter((c) => c.zone === outage.zone);
      const newNotifications = affectedCustomers.map((customer) => ({
        id: `notif_${Date.now()}_${customer.id}`,
        type: 'outage',
        title: 'Water Outage Alert',
        message: `Water outage in your zone (${outage.zone}) - Expected duration: ${outage.estimatedDuration} hours`,
        severity: 'critical',
        targetMeter: customer.meterNumber || '',
        targetZone: outage.zone || '',
        read: false,
        createdAt: new Date().toISOString(),
      }));

      return {
        ...prev,
        outages: [...prev.outages, outage],
        notifications: [...prev.notifications, ...newNotifications],
        systemHealth: Math.max(0, prev.systemHealth - 15),
        lastUpdate: new Date().toISOString(),
      };
    });
  }, []);

  // Resolve outage
  const resolveOutage = useCallback((outageId: string) => {
    setState((prev) => {
      const outage = prev.outages.find((o) => o.id === outageId);
      if (!outage) return prev;

      const affectedCustomers = prev.customers.filter((c) => c.zone === outage.zone);
      const newNotifications = affectedCustomers.map((customer) => ({
        id: `notif_${Date.now()}_${customer.id}`,
        type: 'outage_resolved',
        title: 'Water Service Restored',
        message: `Water service has been restored in zone ${outage.zone}`,
        severity: 'success',
        targetMeter: customer.meterNumber || '',
        targetZone: outage.zone || '',
        read: false,
        createdAt: new Date().toISOString(),
      }));

      return {
        ...prev,
        outages: prev.outages.map((o) =>
          o.id === outageId ? { ...o, status: 'resolved', resolvedAt: new Date().toISOString() } : o
        ),
        notifications: [...prev.notifications, ...newNotifications],
        systemHealth: Math.min(100, prev.systemHealth + 15),
        lastUpdate: new Date().toISOString(),
      };
    });
  }, []);

  // Generate bill
  const generateBill = useCallback((customerId: string, amount: number) => {
    setState((prev) => {
      const customer = prev.customers.find((c) => c.id === customerId);
      if (!customer) return prev;

      const newBill = {
        id: `bill_${Date.now()}`,
        billNumber: `BIL-${Date.now()}`,
        accountId: customerId,
        meterNumber: customer.meterNumber,
        billingPeriod: new Date().toLocaleDateString(),
        issueDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        amount,
        paidAmount: 0,
        status: 'pending',
        consumption: Math.floor(Math.random() * 100) + 20,
      };

      return {
        ...prev,
        bills: [...prev.bills, newBill],
        notifications: [
          ...prev.notifications,
          {
            id: `notif_${Date.now()}`,
            type: 'bill',
            title: 'New Bill Generated',
            message: `New water bill of ${amount} SR has been generated`,
            severity: 'info',
            targetMeter: customer.meterNumber || '',
            targetZone: '',
            read: false,
            createdAt: new Date().toISOString(),
          },
        ],
        lastUpdate: new Date().toISOString(),
      };
    });
  }, []);

  // Record payment
  const recordPayment = useCallback((billId: string, amount: number) => {
    setState((prev) => {
      const bill = prev.bills.find((b) => b.id === billId);
      if (!bill) return prev;

      const newPayment = {
        id: `pay_${Date.now()}`,
        billId,
        amount,
        paymentMethod: 'bank_transfer',
        transactionId: `TXN-${Date.now()}`,
        paymentDate: new Date().toISOString(),
        status: 'completed',
      };

      return {
        ...prev,
        payments: [...prev.payments, newPayment],
        bills: prev.bills.map((b) =>
          b.id === billId
            ? {
                ...b,
                paidAmount: (b.paidAmount || 0) + amount,
                status: (b.paidAmount || 0) + amount >= b.amount ? 'paid' : 'pending',
              }
            : b
        ),
        notifications: [
          ...prev.notifications,
          {
            id: `notif_${Date.now()}`,
            type: 'payment',
            title: 'Payment Received',
            message: `Payment of ${amount} SR has been received`,
            severity: 'success',
            targetMeter: bill.meterNumber || '',
            targetZone: '',
            read: false,
            createdAt: new Date().toISOString(),
          },
        ],
        lastUpdate: new Date().toISOString(),
      };
    });
  }, []);

  // Add notification
  const addNotification = useCallback((notification: SystemData) => {
    setState((prev) => ({
      ...prev,
      notifications: [...prev.notifications, notification],
      lastUpdate: new Date().toISOString(),
    }));
  }, []);

  // Remove notification
  const removeNotification = useCallback((notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== notificationId),
      lastUpdate: new Date().toISOString(),
    }));
  }, []);

  // Add maintenance task
  const addMaintenanceTask = useCallback((task: SystemData) => {
    setState((prev) => ({
      ...prev,
      maintenanceTasks: [...prev.maintenanceTasks, task],
      notifications: [
        ...prev.notifications,
        {
          id: `notif_${Date.now()}`,
          type: 'maintenance',
          title: 'Maintenance Scheduled',
          message: `Maintenance task scheduled for ${task.zone}: ${task.description}`,
          severity: 'warning',
          targetMeter: '',
          targetZone: task.zone || '',
          read: false,
          createdAt: new Date().toISOString(),
        },
      ],
      lastUpdate: new Date().toISOString(),
    }));
  }, []);

  // Update maintenance task
  const updateMaintenanceTask = useCallback((taskId: string, status: string) => {
    setState((prev) => ({
      ...prev,
      maintenanceTasks: prev.maintenanceTasks.map((t) =>
        t.id === taskId ? { ...t, status } : t
      ),
      lastUpdate: new Date().toISOString(),
    }));
  }, []);

  // Get customer data
  const getCustomerData = useCallback(
    (meterNumber: string) => {
      return state.customers.find((c) => c.meterNumber === meterNumber);
    },
    [state.customers]
  );

  // Get customer complaints
  const getCustomerComplaints = useCallback(
    (meterNumber: string) => {
      return state.complaints.filter((c) => c.meterNumber === meterNumber);
    },
    [state.complaints]
  );

  // Get customer bills
  const getCustomerBills = useCallback(
    (meterNumber: string) => {
      return state.bills.filter((b) => b.meterNumber === meterNumber);
    },
    [state.bills]
  );

  // Get customer notifications
  const getCustomerNotifications = useCallback(
    (meterNumber: string) => {
      const customer = state.customers.find((c) => c.meterNumber === meterNumber);
      return state.notifications.filter(
        (n) => n.targetMeter === meterNumber || n.targetZone === customer?.zone
      );
    },
    [state.notifications, state.customers]
  );

  // Get zone outages
  const getZoneOutages = useCallback(
    (zone: string) => {
      return state.outages.filter((o) => o.zone === zone && o.status === 'active');
    },
    [state.outages]
  );

  // Simulate system events
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        const randomEvent = Math.random();

        // 10% chance of system health fluctuation
        if (randomEvent < 0.1) {
          const healthChange = Math.random() > 0.5 ? 2 : -2;
          return {
            ...prev,
            systemHealth: Math.max(0, Math.min(100, prev.systemHealth + healthChange)),
            lastUpdate: new Date().toISOString(),
          };
        }

        return prev;
      });
    }, 15000); // Every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return {
    state,
    addComplaint,
    updateComplaintStatus,
    createOutage,
    resolveOutage,
    generateBill,
    recordPayment,
    addNotification,
    removeNotification,
    addMaintenanceTask,
    updateMaintenanceTask,
    getCustomerData,
    getCustomerComplaints,
    getCustomerBills,
    getCustomerNotifications,
    getZoneOutages,
  };
};
