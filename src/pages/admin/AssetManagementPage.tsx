import React from "react";
import Card from "../../components/Card";
import { mockWaterAssets } from "../../mock-data";

const AssetManagementPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Asset Management</h1>
      <div className="space-y-4">
        {mockWaterAssets.map((asset) => (
          <Card key={asset.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{asset.name}</h3>
                <p className="text-gray-600 text-sm">
                  Type: {asset.type} | Location: {asset.location}
                </p>
                <p className="text-gray-600 text-sm">
                  Installed: {asset.installationDate}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm ${asset.status === "operational" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
              >
                {asset.status}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AssetManagementPage;
