import { useEffect, useState } from "react";
import {
  Activity,
  Users,
  Globe,
  Mail,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { healthCheck } from "@/services/api";
import { HealthCheckResponse } from "@/types";
import toast from "react-hot-toast";

interface DashboardStats {
  totalUsers: number;
  totalDomains: number;
  totalMailboxes: number;
  activeTasks: number;
  healthStatus: "healthy" | "degraded" | "unhealthy";
  unhealthyComponents: number;
}

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalDomains: 0,
    totalMailboxes: 0,
    activeTasks: 0,
    healthStatus: "healthy",
    unhealthyComponents: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [mockMode, setMockMode] = useState(false);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Load health check data
      const healthData = (await healthCheck.getAll()) as HealthCheckResponse;
      const unhealthyCount = healthData.checks.filter(
        (check) => check.status === "unhealthy"
      ).length;

      setStats((prev) => ({
        ...prev,
        healthStatus: healthData.status,
        unhealthyComponents: unhealthyCount,
      }));

      setMockMode(false);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);

      // Enable mock mode if James server is not available
      if (!mockMode) {
        setMockMode(true);
        toast.error("James server not available. Running in demo mode.", {
          duration: 5000,
        });

        // Set mock data
        setStats({
          totalUsers: 25,
          totalDomains: 3,
          totalMailboxes: 127,
          activeTasks: 2,
          healthStatus: "healthy",
          unhealthyComponents: 0,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getHealthIcon = () => {
    switch (stats.healthStatus) {
      case "healthy":
        return <CheckCircle className="h-8 w-8 text-green-500" />;
      case "degraded":
        return <AlertCircle className="h-8 w-8 text-yellow-500" />;
      case "unhealthy":
        return <XCircle className="h-8 w-8 text-red-500" />;
      default:
        return <Activity className="h-8 w-8 text-gray-500" />;
    }
  };

  const getHealthStatusText = () => {
    if (mockMode) {
      return "Demo mode - James server not connected";
    }
    switch (stats.healthStatus) {
      case "healthy":
        return "All systems operational";
      case "degraded":
        return "Some systems degraded";
      case "unhealthy":
        return "System issues detected";
      default:
        return "Status unknown";
    }
  };

  const getHealthStatusColor = () => {
    if (mockMode) {
      return "text-blue-600";
    }
    switch (stats.healthStatus) {
      case "healthy":
        return "text-green-600";
      case "degraded":
        return "text-yellow-600";
      case "unhealthy":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Overview of your James Mail Server
          {mockMode && (
            <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Demo Mode
            </span>
          )}
        </p>
      </div>

      {/* Connection Status Alert */}
      {mockMode && (
        <div className="rounded-md bg-blue-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertCircle className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                James Server Not Connected
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>
                  The dashboard is running in demo mode with sample data. To
                  connect to your James server, ensure it's running with
                  WebAdmin enabled on port 8000.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Health Status Card */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {getHealthIcon()}
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                System Health
              </h3>
              <p className={`text-sm ${getHealthStatusColor()}`}>
                {getHealthStatusText()}
              </p>
            </div>
          </div>
          {stats.unhealthyComponents > 0 && (
            <div className="text-right">
              <p className="text-sm text-gray-500">Unhealthy Components</p>
              <p className="text-2xl font-bold text-red-600">
                {stats.unhealthyComponents}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Users
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isLoading ? "..." : stats.totalUsers}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Globe className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Domains
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isLoading ? "..." : stats.totalDomains}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Mail className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Mailboxes
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isLoading ? "..." : stats.totalMailboxes}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Active Tasks
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {isLoading ? "..." : stats.activeTasks}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="h-5 w-5 text-primary-600 mr-3" />
            <span className="text-sm font-medium text-gray-900">
              Add New User
            </span>
          </button>
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Globe className="h-5 w-5 text-primary-600 mr-3" />
            <span className="text-sm font-medium text-gray-900">
              Add New Domain
            </span>
          </button>
          <button
            onClick={loadDashboardData}
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Activity className="h-5 w-5 text-primary-600 mr-3" />
            <span className="text-sm font-medium text-gray-900">
              Run Health Check
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
