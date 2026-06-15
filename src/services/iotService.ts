import { ConnectionStatus, SensorReading, WellnessLevel } from "../types/app";

export interface RealtimeHandlers {
  onReading: (reading: SensorReading) => void;
  onStatusChange: (status: ConnectionStatus) => void;
  onError: (message: string) => void;
}

export function classifyReading(reading: SensorReading): WellnessLevel {
  if (reading.heartRate >= 115 || reading.stressIndex >= 82 || reading.temperatureCelsius >= 38) {
    return WellnessLevel.Critical;
  }

  if (reading.heartRate >= 95 || reading.stressIndex >= 65 || reading.temperatureCelsius >= 37.4) {
    return WellnessLevel.Attention;
  }

  return WellnessLevel.Stable;
}

export class IotRealtimeClient {
  private socket: WebSocket | null = null;
  private simulationTimer: ReturnType<typeof setInterval> | null = null;

  constructor(
    private readonly url: string,
    private readonly handlers: RealtimeHandlers
  ) {}

  connect(): void {
    this.handlers.onStatusChange(ConnectionStatus.Connecting);

    try {
      this.socket = new WebSocket(this.url);
      this.socket.onopen = (): void => {
        this.handlers.onStatusChange(ConnectionStatus.Online);
      };
      this.socket.onmessage = (event: WebSocketMessageEvent): void => {
        const reading = JSON.parse(String(event.data)) as SensorReading;
        this.handlers.onReading(reading);
      };
      this.socket.onerror = (): void => {
        this.handlers.onError("Nao foi possivel conectar ao servidor WebSocket. Usando simulacao local.");
        this.startLocalSimulation();
      };
      this.socket.onclose = (): void => {
        this.handlers.onStatusChange(ConnectionStatus.Offline);
      };
    } catch {
      this.handlers.onError("WebSocket indisponivel. Usando simulacao local.");
      this.startLocalSimulation();
    }
  }

  disconnect(): void {
    this.socket?.close();
    this.socket = null;

    if (this.simulationTimer !== null) {
      clearInterval(this.simulationTimer);
      this.simulationTimer = null;
    }

    this.handlers.onStatusChange(ConnectionStatus.Offline);
  }

  private startLocalSimulation(): void {
    this.handlers.onStatusChange(ConnectionStatus.Online);
    if (this.simulationTimer !== null) {
      return;
    }

    this.simulationTimer = setInterval(() => {
      this.handlers.onReading(createSimulatedReading());
    }, 2500);
  }
}

export function createSimulatedReading(): SensorReading {
  const now = new Date();
  const heartRate = randomInt(68, 118);
  const stressIndex = randomInt(18, 88);
  const temperatureCelsius = Number((36.1 + Math.random() * 2).toFixed(1));

  return {
    id: `reading-${now.getTime()}`,
    deviceId: "care-band-demo-01",
    heartRate,
    stressIndex,
    temperatureCelsius,
    stepsToday: randomInt(2200, 11200),
    capturedAt: now.toISOString()
  };
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
