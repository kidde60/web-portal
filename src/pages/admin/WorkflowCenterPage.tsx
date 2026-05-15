import React from "react";
import Card from "../../components/Card";
import { mockMaintenanceTasks } from "../../mock-data";

const WorkflowCenterPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Workflow Center</h1>
      <div className="space-y-4">
        {mockMaintenanceTasks.slice(0, 10).map((task) => (
          <Card key={task.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{task.title}</h3>
                <p className="text-gray-600 text-sm">
                  Asset: {task.assetId} | Due: {task.dueDate}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm ${task.status === "completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
              >
                {task.status}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WorkflowCenterPage;
