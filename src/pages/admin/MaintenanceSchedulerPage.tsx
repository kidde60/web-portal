import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Wrench } from "lucide-react";
import Button from "../../components/Button";
import { useToastContext } from "../../context/ToastContext";

interface MaintenanceTask {
  id: string;
  zone: string;
  type: string;
  description: string;
  scheduledDate: string;
  status: "scheduled" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  estimatedDuration: number;
  affectedCustomers: number;
}

const MaintenanceSchedulerPage: React.FC = () => {
  const { success, warning, info } = useToastContext();
  const [tasks, setTasks] = useState<MaintenanceTask[]>([
    {
      id: "maint_1",
      zone: "Zone A",
      type: "Pipe Replacement",
      description: "Replace aging pipes in main distribution line",
      scheduledDate: "2026-05-20",
      status: "scheduled",
      priority: "high",
      estimatedDuration: 4,
      affectedCustomers: 45,
    },
    {
      id: "maint_2",
      zone: "Zone B",
      type: "Valve Inspection",
      description: "Routine inspection of pressure relief valves",
      scheduledDate: "2026-05-22",
      status: "scheduled",
      priority: "medium",
      estimatedDuration: 2,
      affectedCustomers: 0,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    zone: "Zone A",
    type: "Pipe Replacement",
    description: "",
    scheduledDate: "",
    priority: "medium",
    estimatedDuration: 2,
  });

  const handleAddTask = () => {
    if (!formData.description || !formData.scheduledDate) {
      warning("Incomplete Form", "Please fill in all required fields");
      return;
    }

    const newTask: MaintenanceTask = {
      id: `maint_${Date.now()}`,
      zone: formData.zone,
      type: formData.type,
      description: formData.description,
      scheduledDate: formData.scheduledDate,
      status: "scheduled",
      priority: formData.priority as "low" | "medium" | "high",
      estimatedDuration: formData.estimatedDuration,
      affectedCustomers: Math.floor(Math.random() * 50),
    };

    setTasks([...tasks, newTask]);
    success("Task Created", `Maintenance task scheduled for ${formData.zone}`);
    setFormData({
      zone: "Zone A",
      type: "Pipe Replacement",
      description: "",
      scheduledDate: "",
      priority: "medium",
      estimatedDuration: 2,
    });
    setShowForm(false);
  };

  const handleStartTask = (id: string) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, status: "in_progress" } : t)),
    );
    success("Task Started", "Maintenance work has begun");
    info("Notification Sent", "Affected customers have been notified");
  };

  const handleCompleteTask = (id: string) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, status: "completed" } : t)),
    );
    success("Task Completed", "Maintenance work has been completed");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-50 border-green-200";
      case "in_progress":
        return "bg-blue-50 border-blue-200";
      case "scheduled":
        return "bg-gray-50 border-gray-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Wrench className="w-8 h-8 text-blue-600" />
                Maintenance Scheduler
              </h1>
              <p className="text-gray-600 mt-1">
                Schedule and track preventive maintenance
              </p>
            </div>
            <Button variant="primary" onClick={() => setShowForm(!showForm)}>
              <Plus className="w-4 h-4" />
              Schedule Maintenance
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg border border-gray-200 p-6 mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Schedule New Maintenance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Zone
                </label>
                <select
                  value={formData.zone}
                  onChange={(e) =>
                    setFormData({ ...formData, zone: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option>Zone A</option>
                  <option>Zone B</option>
                  <option>Zone C</option>
                  <option>Zone D</option>
                  <option>Zone E</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option>Pipe Replacement</option>
                  <option>Valve Inspection</option>
                  <option>Pump Maintenance</option>
                  <option>Meter Calibration</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scheduled Date
                </label>
                <input
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) =>
                    setFormData({ ...formData, scheduledDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({ ...formData, priority: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Describe the maintenance work..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <Button variant="primary" onClick={handleAddTask}>
                Schedule Task
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </motion.div>
        )}

        {/* Tasks List */}
        <div className="space-y-4">
          {tasks.map((task, idx) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-lg border p-6 ${getStatusColor(task.status)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {task.type}
                    </h3>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded border ${getPriorityColor(task.priority)}`}
                    >
                      {task.priority}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        task.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : task.status === "in_progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-2">{task.description}</p>
                  <div className="flex gap-6 mt-3 text-sm text-gray-600">
                    <span>📍 {task.zone}</span>
                    <span>
                      📅 {new Date(task.scheduledDate).toLocaleDateString()}
                    </span>
                    <span>⏱️ {task.estimatedDuration}h</span>
                    <span>👥 {task.affectedCustomers} customers</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  {task.status === "scheduled" && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleStartTask(task.id)}
                    >
                      Start
                    </Button>
                  )}
                  {task.status === "in_progress" && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleCompleteTask(task.id)}
                    >
                      Complete
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaintenanceSchedulerPage;
