import { useState } from "react";
import { HardDrive, Users, Globe, Settings } from "lucide-react";

export function QuotasPage() {
  const [activeTab, setActiveTab] = useState<"users" | "domains" | "global">(
    "users"
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Quotas</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage storage quotas for users, domains, and global settings
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab("users")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "users"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            User Quotas
          </button>
          <button
            onClick={() => setActiveTab("domains")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "domains"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Globe className="h-4 w-4 inline mr-2" />
            Domain Quotas
          </button>
          <button
            onClick={() => setActiveTab("global")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "global"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Settings className="h-4 w-4 inline mr-2" />
            Global Quotas
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {activeTab === "users" && "User Quotas"}
            {activeTab === "domains" && "Domain Quotas"}
            {activeTab === "global" && "Global Quotas"}
          </h3>
        </div>
        <div className="p-6">
          <div className="text-center py-8 text-gray-500">
            <HardDrive className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No quota data available</p>
            <p className="text-sm">
              Quota information will appear here when configured
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
