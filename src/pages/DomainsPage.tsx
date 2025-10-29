import { useState, useEffect } from "react";
import { Plus, Search, Globe, Trash2, RefreshCw } from "lucide-react";
import { domains } from "@/services/api";
import { Domain } from "@/types";
import toast from "react-hot-toast";

export function DomainsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [domainsList, setDomainsList] = useState<Domain[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDomain, setNewDomain] = useState("");

  useEffect(() => {
    loadDomains();
  }, []);

  const loadDomains = async () => {
    try {
      setIsLoading(true);
      console.log("Loading domains...");
      const data = (await domains.list()) as string[];
      console.log("Domains API response:", data);
      // Convert string array to Domain objects
      const domainObjects = data.map((name) => ({ name }));
      console.log("Converted domains:", domainObjects);
      setDomainsList(domainObjects);
    } catch (error) {
      console.error("Failed to load domains:", error);
      toast.error("Failed to load domains");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddDomain = async () => {
    if (!newDomain.trim()) {
      toast.error("Please enter a domain name");
      return;
    }

    try {
      await domains.create(newDomain.trim());
      toast.success(`Domain ${newDomain} created successfully`);
      setNewDomain("");
      setShowAddModal(false);
      loadDomains();
    } catch (error) {
      console.error("Failed to create domain:", error);
      toast.error("Failed to create domain");
    }
  };

  const handleDeleteDomain = async (domain: string) => {
    if (!confirm(`Are you sure you want to delete domain "${domain}"?`)) {
      return;
    }

    try {
      await domains.delete(domain);
      toast.success(`Domain ${domain} deleted successfully`);
      loadDomains();
    } catch (error) {
      console.error("Failed to delete domain:", error);
      toast.error("Failed to delete domain");
    }
  };

  const filteredDomains = domainsList.filter((domain) =>
    domain.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Domains</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage mail server domains and their configurations
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Domain
          </button>
          <button
            onClick={loadDomains}
            disabled={isLoading}
            className="btn btn-secondary"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search domains..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Domains Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">All Domains</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Domain Name</th>
                <th>Users</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
                    <p className="mt-2">Loading domains...</p>
                  </td>
                </tr>
              ) : filteredDomains.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-500">
                    <Globe className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No domains found</p>
                    <p className="text-sm">Start by adding your first domain</p>
                  </td>
                </tr>
              ) : (
                filteredDomains.map((domain) => (
                  <tr key={domain.name}>
                    <td className="font-medium text-gray-900">{domain.name}</td>
                    <td className="text-gray-500">-</td>
                    <td>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </td>
                    <td>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleDeleteDomain(domain.name)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete Domain"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Domain Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Add New Domain
              </h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Domain Name
                </label>
                <input
                  type="text"
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  placeholder="example.com"
                  className="input w-full"
                  onKeyPress={(e) => e.key === "Enter" && handleAddDomain()}
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewDomain("");
                  }}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button onClick={handleAddDomain} className="btn btn-primary">
                  Add Domain
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
