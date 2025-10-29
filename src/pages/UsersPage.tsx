import { useState, useEffect } from "react";
import { Plus, Search, Users, Trash2, RefreshCw, Pencil } from "lucide-react";
import { users, domains } from "@/services/api";
import { User, Domain } from "@/types";
import toast from "react-hot-toast";

export function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [usersList, setUsersList] = useState<User[]>([]);
  const [domainsList, setDomainsList] = useState<Domain[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    domain: "",
  });

  useEffect(() => {
    loadUsers();
    loadDomains();
  }, []);

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      const data = (await users.list()) as User[];
      setUsersList(data);
    } catch (error) {
      console.error("Failed to load users:", error);
      toast.error("Failed to load users");
    } finally {
      setIsLoading(false);
    }
  };

  const loadDomains = async () => {
    try {
      const data = (await domains.list()) as string[];
      // Convert string array to Domain objects
      const domainObjects = data.map((name) => ({ name }));
      setDomainsList(domainObjects);
    } catch (error) {
      console.error("Failed to load domains:", error);
    }
  };

  const handleAddUser = async () => {
    if (
      !newUser.username.trim() ||
      !newUser.password.trim() ||
      !newUser.domain.trim()
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    const fullUsername = `${newUser.username}@${newUser.domain}`;

    try {
      await users.create(fullUsername, newUser.password);
      toast.success(`User ${fullUsername} created successfully`);
      setNewUser({ username: "", password: "", domain: "" });
      setShowAddModal(false);
      loadUsers();
    } catch (error) {
      console.error("Failed to create user:", error);
      toast.error("Failed to create user");
    }
  };

  const handleDeleteUser = async (username: string) => {
    if (!confirm(`Are you sure you want to delete user "${username}"?`)) {
      return;
    }

    try {
      await users.delete(username);
      toast.success(`User ${username} deleted successfully`);
      loadUsers();
    } catch (error) {
      console.error("Failed to delete user:", error);
      toast.error("Failed to delete user");
    }
  };

  const filteredUsers = usersList.filter((user) =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage mail server users and their accounts
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </button>
          <button className="btn btn-danger">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete User
          </button>
          <button className="btn btn-secondary">
            <Pencil className="h-4 w-4 mr-2" />
            Update User
          </button>
          <button
            onClick={loadUsers}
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
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">All Users</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Domain</th>
                <th>Mailboxes</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
                    <p className="mt-2">Loading users...</p>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No users found</p>
                    <p className="text-sm">Start by adding your first user</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const [username, domain] = user.username.split("@");
                  return (
                    <tr key={user.username}>
                      <td className="font-medium text-gray-900">{username}</td>
                      <td className="text-gray-500">{domain}</td>
                      <td className="text-gray-500">-</td>
                      <td>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleDeleteUser(user.username)}
                            className="text-red-600 hover:text-red-800"
                            title="Delete User"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Add New User
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Domain
                  </label>
                  <select
                    value={newUser.domain}
                    onChange={(e) =>
                      setNewUser({ ...newUser, domain: e.target.value })
                    }
                    className="input w-full"
                  >
                    <option value="">Select a domain</option>
                    {domainsList.map((domain) => (
                      <option key={domain.name} value={domain.name}>
                        {domain.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={newUser.username}
                    onChange={(e) =>
                      setNewUser({ ...newUser, username: e.target.value })
                    }
                    placeholder="username"
                    className="input w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) =>
                      setNewUser({ ...newUser, password: e.target.value })
                    }
                    placeholder="password"
                    className="input w-full"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewUser({ username: "", password: "", domain: "" });
                  }}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button onClick={handleAddUser} className="btn btn-primary">
                  Add User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
