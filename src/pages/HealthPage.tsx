import { useEffect, useState } from 'react';
import { 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  RefreshCw,
  Clock
} from 'lucide-react';
import { healthCheck } from '@/services/api';
import { HealthCheckResponse, HealthCheck } from '@/types';
import toast from 'react-hot-toast';

export function HealthPage() {
  const [healthData, setHealthData] = useState<HealthCheckResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    loadHealthData();
    const interval = setInterval(loadHealthData, 30000); // Auto-refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadHealthData = async () => {
    try {
      setIsLoading(true);
      const data = await healthCheck.getAll() as HealthCheckResponse;
      setHealthData(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to load health data:', error);
      toast.error('Failed to load health check data');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'degraded':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'unhealthy':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 bg-green-50';
      case 'degraded':
        return 'text-yellow-600 bg-yellow-50';
      case 'unhealthy':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getOverallStatusColor = () => {
    if (!healthData) return 'text-gray-600';
    switch (healthData.status) {
      case 'healthy':
        return 'text-green-600';
      case 'degraded':
        return 'text-yellow-600';
      case 'unhealthy':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Health Check</h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor the health status of James Mail Server components
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {lastUpdated && (
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="h-4 w-4 mr-1" />
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
          )}
          <button
            onClick={loadHealthData}
            disabled={isLoading}
            className="btn btn-primary btn-sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Overall Status */}
      {healthData && (
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Overall Status</h3>
              <p className={`text-2xl font-bold ${getOverallStatusColor()}`}>
                {healthData.status.toUpperCase()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Components Checked</p>
              <p className="text-2xl font-bold text-gray-900">
                {healthData.checks.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Component Status List */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Component Status</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {isLoading ? (
            <div className="p-6 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-2 text-sm text-gray-500">Loading health data...</p>
            </div>
          ) : healthData?.checks.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-sm text-gray-500">No health checks available</p>
            </div>
          ) : (
            healthData?.checks.map((check: HealthCheck, index: number) => (
              <div key={index} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(check.status)}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">
                        {check.componentName}
                      </h4>
                      {check.cause && (
                        <p className="text-sm text-gray-500 mt-1">{check.cause}</p>
                      )}
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(check.status)}`}>
                    {check.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Health Check Information */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Health Check Information</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-start space-x-2">
            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
            <span><strong>Healthy:</strong> Component works normally</span>
          </div>
          <div className="flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
            <span><strong>Degraded:</strong> Component works in degraded mode. Some non-critical services may not be working, or latencies are high.</span>
          </div>
          <div className="flex items-start space-x-2">
            <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
            <span><strong>Unhealthy:</strong> The component is currently not working.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
