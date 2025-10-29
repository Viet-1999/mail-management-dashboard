// Health Check Types
export interface HealthCheck {
  componentName: string;
  escapedComponentName: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  cause?: string;
}

export interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  checks: HealthCheck[];
}

// Domain Types
export interface Domain {
  name: string;
}

// User Types
export interface User {
  username: string;
  password?: string;
}

// Mailbox Types
export interface Mailbox {
  name: string;
  namespace: string;
  user: string;
  messageCount: number;
  unreadCount: number;
  totalSize: number;
}

// Quota Types
export interface Quota {
  count: number;
  size: number;
}

export interface UserQuota {
  username: string;
  quota: Quota;
}

export interface DomainQuota {
  domain: string;
  quota: Quota;
}

export interface GlobalQuota {
  quota: Quota;
}

// Task Types
export interface Task {
  taskId: string;
  type: string;
  status: 'waiting' | 'inProgress' | 'canceledRequested' | 'completed' | 'canceled' | 'failed';
  submittedDate: string;
  startedDate?: string;
  completedDate?: string;
  additionalInformation?: Record<string, any>;
}

// Server Types
export interface ConnectedUser {
  username: string;
  protocol: string;
  endpoint: string;
  remoteAddress: string;
  connectionDate: string;
  isActive: boolean;
  isOpen: boolean;
  isWritable: boolean;
  isEncrypted: boolean;
  protocolSpecificInformation?: Record<string, any>;
}

export interface Channel {
  protocol: string;
  endpoint: string;
  remoteAddress: string;
  connectionDate: string;
  isActive: boolean;
  isOpen: boolean;
  isWritable: boolean;
  isEncrypted: boolean;
  username: string;
  protocolSpecificInformation?: Record<string, any>;
}

// Mail Queue Types
export interface MailQueue {
  name: string;
  size: number;
  oldestItem?: string;
  newestItem?: string;
}

// Mail Repository Types
export interface MailRepository {
  name: string;
  path: string;
  size: number;
  messageCount: number;
}

// Address Mapping Types
export interface AddressMapping {
  source: string;
  destination: string[];
  type: 'alias' | 'forward' | 'group' | 'regex';
}

// API Response Types
export interface ApiError {
  statusCode: number;
  type: string;
  message: string;
  cause?: string;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: ApiError;
}

// Navigation Types
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children?: NavItem[];
}

// Configuration Types
export interface AppConfig {
  jamesApiUrl: string;
  jamesApiTimeout: number;
  jwtEnabled: boolean;
  appTitle: string;
  refreshInterval: number;
}

// Authentication Types
export interface AuthState {
  isAuthenticated: boolean;
  username?: string;
  token?: string;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}
