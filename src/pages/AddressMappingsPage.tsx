import { useState } from "react";
import {
  MapPin,
  Plus,
  Mail,
  ArrowRight,
  Users,
  Regex,
  Trash2,
  Edit,
} from "lucide-react";

export function AddressMappingsPage() {
  const [activeTab, setActiveTab] = useState<
    "aliases" | "forwards" | "groups" | "regex"
  >("aliases");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Address Mappings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage email aliases, forwards, groups, and regex mappings
          </p>
        </div>
        <button className="btn btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Add Mapping
        </button>
        <button className="btn btn-danger">
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Mapping
        </button>
        <button className="btn btn-secondary">
          <Edit className="h-4 w-4 mr-2" />
          Update Mapping
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab("aliases")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "aliases"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Mail className="h-4 w-4 inline mr-2" />
            Aliases
          </button>
          <button
            onClick={() => setActiveTab("forwards")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "forwards"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <ArrowRight className="h-4 w-4 inline mr-2" />
            Forwards
          </button>
          <button
            onClick={() => setActiveTab("groups")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "groups"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            Groups
          </button>
          <button
            onClick={() => setActiveTab("regex")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === "regex"
                ? "border-primary-500 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Regex className="h-4 w-4 inline mr-2" />
            Regex Mappings
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {activeTab === "aliases" && "Email Aliases"}
            {activeTab === "forwards" && "Email Forwards"}
            {activeTab === "groups" && "Email Groups"}
            {activeTab === "regex" && "Regex Mappings"}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Source Address</th>
                <th>Destination</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="text-center py-8 text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No address mappings found</p>
                  <p className="text-sm">
                    Start by adding your first address mapping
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
