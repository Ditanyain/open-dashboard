export interface SessionLocation {
  city: string | null;
  country: string | null;
}

export interface SessionDevice {
  deviceType: string | null;
  browser: string | null;
  os: string | null;
}

export interface SessionItem {
  sessionId: string;
  userAgent: string;
  ipAddress: string;
  location: SessionLocation;
  device: SessionDevice;
  createdAt: string;
}

export interface SessionsResponseData {
  sessions: SessionItem[];
}

export interface SessionsResponse {
  status: string;
  message: string;
  data: SessionsResponseData;
}
