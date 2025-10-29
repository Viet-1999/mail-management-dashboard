import { Server, RefreshCw, Users, Wifi, WifiOff, Shield } from "lucide-react";

export function ServerPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Server Administration
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage server settings, certificates, and active connections
          </p>
        </div>
      </div>

      {/* Server Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-primary-600" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">
                Certificates
              </h3>
              <p className="text-sm text-gray-500">
                Manage server certificates
              </p>
            </div>
          </div>
          <div className="mt-4">
            <button className="btn btn-primary btn-sm w-full">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reload Certificates
            </button>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-primary-600" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">
                Connected Users
              </h3>
              <p className="text-sm text-gray-500">Manage active connections</p>
            </div>
          </div>
          <div className="mt-4">
            <button className="btn btn-secondary btn-sm w-full">
              <WifiOff className="h-4 w-4 mr-2" />
              Disconnect All
            </button>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <Server className="h-8 w-8 text-primary-600" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">
                Server Status
              </h3>
              <p className="text-sm text-gray-500">View server information</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-sm text-green-600">
              <Wifi className="h-4 w-4 mr-1" />
              Online
            </div>
          </div>
        </div>
      </div>

      {/* Connected Users */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Connected Users</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Protocol</th>
                <th>Remote Address</th>
                <th>Connection Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No connected users</p>
                  <p className="text-sm">Active connections will appear here</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
