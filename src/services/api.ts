import axios, { AxiosInstance, AxiosResponse, AxiosError } from "axios";
import toast from "react-hot-toast";
import { ApiError } from "@/types";

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_JAMES_API_URL || "http://localhost:8000",
  timeout: parseInt(import.meta.env.VITE_JAMES_API_TIMEOUT || "30000"),
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("james_auth_token") || ""}`,
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem("james_auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    const apiError: ApiError = {
      statusCode: error.response?.status || 500,
      type: "API_ERROR",
      message: error.message,
      cause: (error.response?.data as any)?.message || error.message,
    };

    // Handle specific error cases
    if (error.response && error.response.status === 401) {
      // Unauthorized - clear auth and redirect to login
      localStorage.removeItem("james_auth_token");
      localStorage.removeItem("james_username");
      window.location.href = "/login";
      toast.error("Session expired. Please login again.");
    } else if (error.response && error.response.status === 403) {
      toast.error(
        "Access denied. You do not have permission to perform this action."
      );
    } else if (error.response && error.response.status === 404) {
      toast.error("Resource not found.");
    } else if (error.response && error.response.status >= 500) {
      toast.error("Server error. Please try again later.");
    } else if (error.code === "ECONNABORTED") {
      toast.error("Request timeout. Please check your connection.");
    } else if (!error.response) {
      toast.error(
        "Network error. Please check your connection to the James server."
      );
    }

    return Promise.reject(apiError);
  }
);

// Generic API wrapper
export const apiRequest = async <T>(
  method: "GET" | "POST" | "PUT" | "DELETE",
  url: string,
  data?: any,
  params?: any
): Promise<T> => {
  try {
    const response = await api.request({
      method,
      url,
      data,
      params,
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Health check endpoint
export const healthCheck = {
  getAll: () => apiRequest("GET", "/healthcheck"),
  getSpecific: (components: string[]) =>
    apiRequest("GET", "/healthcheck", undefined, {
      check: components,
    }),
  getSingle: (component: string) =>
    apiRequest("GET", `/healthcheck/checks/${encodeURIComponent(component)}`),
};

// Domains endpoints
export const domains = {
  list: () => apiRequest("GET", "/domains"),
  create: (domain: string) => apiRequest("PUT", `/domains/${domain}`),
  delete: (domain: string) => apiRequest("DELETE", `/domains/${domain}`),
};

// Users endpoints
export const users = {
  list: (domain?: string) =>
    apiRequest("GET", "/users", undefined, domain ? { domain } : undefined),
  create: (username: string, password: string) =>
    apiRequest("PUT", `/users/${username}`, { password }),
  delete: (username: string) => apiRequest("DELETE", `/users/${username}`),
  updatePassword: (username: string, password: string) =>
    apiRequest("PUT", `/users/${username}`, { password }),
};

// Mailboxes endpoints
export const mailboxes = {
  list: (username: string) => apiRequest("GET", `/users/${username}/mailboxes`),
  create: (username: string, mailbox: string) =>
    apiRequest("PUT", `/users/${username}/mailboxes/${mailbox}`),
  delete: (username: string, mailbox: string) =>
    apiRequest("DELETE", `/users/${username}/mailboxes/${mailbox}`),
  getMessages: (username: string, mailbox: string) =>
    apiRequest("GET", `/users/${username}/mailboxes/${mailbox}/messages`),
};

// Quotas endpoints
export const quotas = {
  getUserQuota: (username: string) =>
    apiRequest("GET", `/quota/users/${username}`),
  setUserQuota: (username: string, quota: { count?: number; size?: number }) =>
    apiRequest("PUT", `/quota/users/${username}`, quota),
  deleteUserQuota: (username: string) =>
    apiRequest("DELETE", `/quota/users/${username}`),
  getDomainQuota: (domain: string) =>
    apiRequest("GET", `/quota/domains/${domain}`),
  setDomainQuota: (domain: string, quota: { count?: number; size?: number }) =>
    apiRequest("PUT", `/quota/domains/${domain}`, quota),
  deleteDomainQuota: (domain: string) =>
    apiRequest("DELETE", `/quota/domains/${domain}`),
  getGlobalQuota: () => apiRequest("GET", "/quota/global"),
  setGlobalQuota: (quota: { count?: number; size?: number }) =>
    apiRequest("PUT", "/quota/global", quota),
  deleteGlobalQuota: () => apiRequest("DELETE", "/quota/global"),
};

// Tasks endpoints
export const tasks = {
  list: (params?: {
    status?: string;
    type?: string;
    submittedBefore?: string;
    submittedAfter?: string;
    startedBefore?: string;
    startedAfter?: string;
    completedBefore?: string;
    completedAfter?: string;
    failedBefore?: string;
    failedAfter?: string;
    offset?: number;
    limit?: number;
  }) => apiRequest("GET", "/tasks", undefined, params),
  get: (taskId: string) => apiRequest("GET", `/tasks/${taskId}`),
  await: (taskId: string, timeout?: string) =>
    apiRequest(
      "GET",
      `/tasks/${taskId}/await`,
      undefined,
      timeout ? { timeout } : undefined
    ),
  cancel: (taskId: string) => apiRequest("DELETE", `/tasks/${taskId}`),
};

// Server administration endpoints
export const server = {
  reloadCertificates: (port?: number) =>
    apiRequest(
      "POST",
      "/servers",
      undefined,
      port ? { port } : { "reload-certificate": "" }
    ),
  getConnectedUsers: () => apiRequest("GET", "/servers/connectedUsers"),
  getChannels: (username?: string) =>
    username
      ? apiRequest("GET", `/servers/channels/${username}`)
      : apiRequest("GET", "/servers/channels"),
  disconnectUser: (username: string) =>
    apiRequest("DELETE", `/servers/channels/${username}`),
  disconnectAllUsers: () => apiRequest("DELETE", "/servers/channels"),
  disconnectUsers: (usernames: string[]) =>
    apiRequest("DELETE", "/servers/channels", usernames),
};

// Mail queues endpoints
export const mailQueues = {
  list: () => apiRequest("GET", "/mailQueues"),
  flush: (mailQueueName: string) =>
    apiRequest("POST", `/mailQueues/${mailQueueName}`, { action: "flush" }),
  clear: (mailQueueName: string) =>
    apiRequest("POST", `/mailQueues/${mailQueueName}`, { action: "clear" }),
};

// Mail repositories endpoints
export const mailRepositories = {
  list: () => apiRequest("GET", "/mailRepositories"),
  create: (name: string, path: string) =>
    apiRequest("POST", "/mailRepositories", { name, path }),
  delete: (name: string) => apiRequest("DELETE", `/mailRepositories/${name}`),
};

// Address mappings endpoints
export const addressMappings = {
  list: () => apiRequest("GET", "/address/mappings"),
  createAlias: (source: string, destination: string) =>
    apiRequest("POST", "/address/aliases", { source, destination }),
  deleteAlias: (source: string, destination: string) =>
    apiRequest("DELETE", `/address/aliases/${source}/${destination}`),
  createForward: (source: string, destination: string) =>
    apiRequest("POST", "/address/forwards", { source, destination }),
  deleteForward: (source: string, destination: string) =>
    apiRequest("DELETE", `/address/forwards/${source}/${destination}`),
  createGroup: (source: string, destination: string) =>
    apiRequest("POST", "/address/groups", { source, destination }),
  deleteGroup: (source: string, destination: string) =>
    apiRequest("DELETE", `/address/groups/${source}/${destination}`),
  createRegexMapping: (source: string, destination: string) =>
    apiRequest("POST", "/address/regex", { source, destination }),
  deleteRegexMapping: (source: string, destination: string) =>
    apiRequest("DELETE", `/address/regex/${source}/${destination}`),
};

export default api;
