import { Archive, Plus, Folder, HardDrive, Trash2, Edit } from "lucide-react";

export function MailRepositoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Mail Repositories
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage mail repositories and storage locations
          </p>
        </div>
        <button className="btn btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Add Repository
        </button>
        <button className="btn btn-danger">
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Repository
        </button>
        <button className="btn btn-secondary">
          <Edit className="h-4 w-4 mr-2" />
          Update Repository
        </button>
      </div>

      {/* Repository Statistics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center">
            <Archive className="h-8 w-8 text-primary-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">
                Total Repositories
              </p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center">
            <HardDrive className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Storage</p>
              <p className="text-2xl font-bold text-gray-900">0 MB</p>
            </div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center">
            <Folder className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">
                Total Messages
              </p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Repositories Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Mail Repositories
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Path</th>
                <th>Size</th>
                <th>Messages</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">
                  <Archive className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No mail repositories found</p>
                  <p className="text-sm">
                    Start by adding your first mail repository
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
