import React from "react";
import Card from "../../components/Card";
import { mockNotifications } from "../../mock-data";

const NotificationsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Notifications</h1>
      <div className="space-y-4">
        {mockNotifications.slice(0, 10).map((notif) => (
          <Card key={notif.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{notif.title}</h3>
                <p className="text-gray-600 text-sm">{notif.message}</p>
                <p className="text-gray-500 text-xs mt-2">{notif.createdAt}</p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm ${notif.read ? "bg-gray-100 text-gray-800" : "bg-blue-100 text-blue-800"}`}
              >
                {notif.read ? "Read" : "Unread"}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
