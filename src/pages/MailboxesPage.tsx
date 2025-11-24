import { useEffect, useState } from "react";
import { Search, Mail, Plus, Trash, Eye } from "lucide-react";
import { Mailbox, User } from "@/types";
import toast from "react-hot-toast";
import { users, mailboxes as mailboxesApi } from "@/services/api";
import { MailboxAddModal } from "@/components/modals/MailboxAddModal";

export function MailboxesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [mailboxes, setMailboxes] = useState<Mailbox[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (selectedUser) {
      loadMailboxes();
    } else {
      setMailboxes([]);
    }
  }, [selectedUser]);

  const loadMailboxes = async () => {
    if (!selectedUser) return;

    try {
      setIsLoading(true);
      const data = (await mailboxesApi.list(selectedUser)) as Mailbox[];
      setMailboxes(data);
    } catch (error) {
      console.error("Failed to load mailboxes:", error);
      toast.error("Failed to load mailboxes");
    } finally {
      setIsLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      setIsLoadingUsers(true);
      const data = (await users.list()) as User[];
      setUsersList(data);
    } catch (error) {
      console.error("Failed to load users:", error);
      toast.error("Failed to load users");
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const filteredMailboxes = mailboxes.filter((mailbox) =>
    mailbox.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMailbox = async (mailbox: string, selectedUser: string) => {
    try {
      setIsLoading(true);
      await mailboxesApi.create(selectedUser, mailbox);
      toast.success("Mailbox created successfully");
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to add mailbox:", error);
      toast.error("Failed to add mailbox");
      setIsLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mailboxes</h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage user mailboxes and their contents
          </p>
        </div>
        <button
          onClick={() => {
            if (!selectedUser) {
              toast.error("Please select a user first");
              return;
            }
            setShowAddModal(true);
          }}
          disabled={!selectedUser}
          className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Mailbox
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search mailboxes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="w-64">
            <select
              value={selectedUser}
              disabled={isLoadingUsers}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="input"
            >
              <option value="">Select a user...</option>
              {usersList.map((user) => (
                <option key={user.username} value={user.username}>
                  {user.username}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mailboxes Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">All Mailboxes</h3>
        </div>
        {!selectedUser ? (
          <div className="text-center py-8 text-gray-500">
            <Mail className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>Please select a user to view mailboxes</p>
          </div>
        ) : isLoading ? (
          <div className="text-center py-8 text-gray-500">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-2">Loading mailboxes...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Mailbox</th>
                  <th>Messages</th>
                  <th>Unread</th>
                  <th>Size</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMailboxes.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-500">
                      <Mail className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No mailboxes found</p>
                      <p className="text-sm">
                        Mailboxes will appear here when they are created
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredMailboxes.map((mailbox) => (
                    <tr key={`${mailbox.user}-${mailbox.name}`}>
                      <td>{mailbox.user}</td>
                      <td>{mailbox.name}</td>
                      <td>{mailbox.messageCount}</td>
                      <td>{mailbox.unreadCount}</td>
                      <td>
                        {mailbox.totalSize
                          ? `${(mailbox.totalSize / 1024).toFixed(2)} KB`
                          : "-"}
                      </td>
                      <td>
                        <div className="flex items-center space-x-2">
                          <button className="text-primary-600 hover:text-primary-800">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-800">
                            <Trash className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {showAddModal && (
        <MailboxAddModal
          open={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            loadMailboxes();
          }}
          onSubmit={(mailbox) => {
            handleAddMailbox(mailbox, selectedUser);
          }}
          selectedUser={selectedUser}
        />
      )}
    </div>
  );
}
