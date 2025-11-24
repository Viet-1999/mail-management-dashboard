import { useState, useEffect } from "react";
import { Clock, RefreshCw, X, Loader2, Search } from "lucide-react";
import { tasks } from "@/services/api";
import { ApiResponse, Task } from "@/types";
import toast from "react-hot-toast";
import { format } from "date-fns";

export function TasksPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [tasksList, setTasksList] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cancelingTaskId, setCancelingTaskId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter tasks based on search term
  const filteredTasks = tasksList.filter((task) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      task.taskId.toLowerCase().includes(searchLower) ||
      task.type.toLowerCase().includes(searchLower) ||
      task.status.toLowerCase().includes(searchLower)
    );
  });

  useEffect(() => {
    loadTasks();
  }, [statusFilter]);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const params =
        statusFilter !== "all" ? { status: statusFilter } : undefined;
      const response = (await tasks.list(params)) as ApiResponse<Task[]>;
      setTasksList(response.data || []);
    } catch (error) {
      console.error("Failed to load tasks:", error);
      toast.error("Failed to load tasks: " + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelTask = async (taskId: string) => {
    if (!confirm(`Are you sure you want to cancel task "${taskId}"?`)) {
      return;
    }

    try {
      setCancelingTaskId(taskId);
      await tasks.cancel(taskId);
      toast.success(`Task ${taskId} canceled successfully`);
      loadTasks();
    } catch (error) {
      console.error("Failed to cancel task:", error);
      toast.error("Failed to cancel task: " + (error as Error).message);
    } finally {
      setCancelingTaskId(null);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    try {
      return format(new Date(dateString), "MMM dd, yyyy HH:mm:ss");
    } catch {
      return dateString;
    }
  };

  const getStatusBadge = (status: Task["status"]) => {
    const statusConfig = {
      waiting: {
        label: "Waiting",
        className: "bg-yellow-50 text-yellow-700 border-yellow-200",
      },
      inProgress: {
        label: "In Progress",
        className: "bg-blue-50 text-blue-700 border-blue-200",
      },
      completed: {
        label: "Completed",
        className: "bg-green-50 text-green-700 border-green-200",
      },
      failed: {
        label: "Failed",
        className: "bg-red-50 text-red-700 border-red-200",
      },
      canceled: {
        label: "Canceled",
        className: "bg-gray-50 text-gray-700 border-gray-200",
      },
      canceledRequested: {
        label: "Cancel Requested",
        className: "bg-orange-50 text-orange-700 border-orange-200",
      },
    };

    const config = statusConfig[status] || statusConfig.waiting;

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}
      >
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor and manage background tasks and operations
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input w-full pl-10"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <label
                htmlFor="statusFilter"
                className="text-sm font-medium text-gray-700"
              >
                Status:
              </label>
              <select
                id="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input w-48"
              >
                <option value="all">All Tasks</option>
                <option value="waiting">Waiting</option>
                <option value="inProgress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
                <option value="canceled">Canceled</option>
                <option value="canceledRequested">Cancel Requested</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <button onClick={loadTasks} className="btn btn-secondary">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tasks Table */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Background Tasks ({filteredTasks.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Task ID</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Started</th>
                  <th>Completed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-gray-500">
                      <Clock className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No tasks found</p>
                      <p className="text-sm">
                        Background tasks will appear here when operations are
                        running
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => (
                    <tr key={task.taskId}>
                      <td className="font-mono text-sm">{task.taskId}</td>
                      <td>{task.type}</td>
                      <td>{getStatusBadge(task.status)}</td>
                      <td className="text-sm text-gray-600">
                        {formatDate(task.submittedDate)}
                      </td>
                      <td className="text-sm text-gray-600">
                        {formatDate(task.startedDate)}
                      </td>
                      <td className="text-sm text-gray-600">
                        {formatDate(task.completedDate)}
                      </td>
                      <td>
                        {task.status === "waiting" ||
                        task.status === "inProgress" ? (
                          <button
                            onClick={() => handleCancelTask(task.taskId)}
                            disabled={cancelingTaskId === task.taskId}
                            className="btn btn-sm btn-danger"
                            title="Cancel task"
                          >
                            {cancelingTaskId === task.taskId ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <X className="h-4 w-4" />
                            )}
                          </button>
                        ) : (
                          <span className="text-gray-400 text-sm">-</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
