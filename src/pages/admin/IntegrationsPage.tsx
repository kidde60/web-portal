import React from "react";
import Card from "../../components/Card";
import { mockSystemIntegrations } from "../../mock-data";

const IntegrationsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">System Integrations</h1>
      <div className="space-y-4">
        {mockSystemIntegrations.map((integration) => (
          <Card key={integration.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{integration.name}</h3>
                <p className="text-gray-600 text-sm">{integration.type}</p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm ${integration.status === "connected" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
              >
                {integration.status}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default IntegrationsPage;
