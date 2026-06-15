export enum ConnectionStatus {
  Idle = "idle",
  Connecting = "connecting",
  Online = "online",
  Offline = "offline",
  Error = "error"
}

export enum WellnessLevel {
  Stable = "stable",
  Attention = "attention",
  Critical = "critical"
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface SensorReading {
  id: string;
  deviceId: string;
  heartRate: number;
  stressIndex: number;
  temperatureCelsius: number;
  stepsToday: number;
  capturedAt: string;
}

export interface NativeLocation {
  latitude: number;
  longitude: number;
  capturedAt: string;
}

export interface PermissionState {
  granted: boolean;
  canAskAgain: boolean;
  message: string;
}
