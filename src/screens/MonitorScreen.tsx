import { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";

import { MetricCard } from "../components/MetricCard";
import { StateBanner } from "../components/StateBanner";
import { classifyReading, IotRealtimeClient } from "../services/iotService";
import { requestCurrentLocation } from "../services/locationService";
import { saveReading } from "../services/storageService";
import { colors, spacing } from "../styles";
import { ConnectionStatus, NativeLocation, PermissionState, SensorReading, WellnessLevel } from "../types/app";

const WS_URL = "ws://localhost:8080";

export function MonitorScreen(): JSX.Element {
  const clientRef = useRef<IotRealtimeClient | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.Idle);
  const [reading, setReading] = useState<SensorReading | null>(null);
  const [lastError, setLastError] = useState<string | null>(null);
  const [permission, setPermission] = useState<PermissionState | null>(null);
  const [location, setLocation] = useState<NativeLocation | null>(null);
  const [isRequestingLocation, setIsRequestingLocation] = useState<boolean>(false);

  useEffect(() => {
    const client = new IotRealtimeClient(WS_URL, {
      onReading: (nextReading) => {
        setReading(nextReading);
        void saveReading(nextReading);
      },
      onStatusChange: setStatus,
      onError: setLastError
    });

    clientRef.current = client;
    client.connect();

    return () => {
      client.disconnect();
      clientRef.current = null;
    };
  }, []);

  const wellnessLevel = useMemo<WellnessLevel | null>(() => {
    return reading === null ? null : classifyReading(reading);
  }, [reading]);

  async function handleLocationRequest(): Promise<void> {
    setIsRequestingLocation(true);
    const result = await requestCurrentLocation();
    setPermission(result.permission);
    setLocation(result.location);
    setIsRequestingLocation(false);
  }

  async function handleShare(): Promise<void> {
    if (reading === null) {
      return;
    }

    await Share.share({
      message: `Care Plus - leitura IoT: ${reading.heartRate} bpm, stress ${reading.stressIndex}, temperatura ${reading.temperatureCelsius}C.`
    });
  }

  const tone = wellnessLevel === WellnessLevel.Critical ? "danger" : wellnessLevel === WellnessLevel.Attention ? "warning" : "default";

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Sinais em tempo real</Text>
        <Text style={styles.subtitle}>WebSocket + dispositivo IoT simulado para monitoramento preventivo.</Text>
      </View>

      <StateBanner
        title={`Conexao: ${status}`}
        message={lastError ?? "Eventos recebidos atualizam a interface automaticamente."}
        tone={lastError === null ? "success" : "error"}
      />

      {reading === null ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator color={colors.primary} />
          <Text style={styles.loadingText}>Aguardando primeira leitura do sensor...</Text>
        </View>
      ) : (
        <>
          <View style={styles.grid}>
            <MetricCard helper="Batimentos por minuto" label="Frequencia" tone={tone} value={`${reading.heartRate}`} />
            <MetricCard helper="Indice calculado" label="Stress" tone={tone} value={`${reading.stressIndex}`} />
            <MetricCard helper="Temperatura corporal" label="Temp." tone={tone} value={`${reading.temperatureCelsius}C`} />
            <MetricCard helper="Movimento diario" label="Passos" value={`${reading.stepsToday}`} />
          </View>

          <StateBanner
            title={wellnessLabel(wellnessLevel)}
            message={`Dispositivo ${reading.deviceId}. Capturado em ${new Date(reading.capturedAt).toLocaleTimeString()}.`}
            tone={wellnessLevel === WellnessLevel.Critical ? "error" : wellnessLevel === WellnessLevel.Stable ? "success" : "info"}
          />
        </>
      )}

      <View style={styles.actions}>
        <Pressable onPress={() => void handleLocationRequest()} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>{isRequestingLocation ? "Solicitando..." : "Usar localizacao"}</Text>
        </Pressable>
        <Pressable disabled={reading === null} onPress={() => void handleShare()} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Compartilhar</Text>
        </Pressable>
      </View>

      {permission !== null ? (
        <StateBanner
          title={permission.granted ? "Permissao concedida" : "Permissao recusada"}
          message={
            location === null
              ? permission.message
              : `Lat ${location.latitude.toFixed(4)}, Long ${location.longitude.toFixed(4)}. ${permission.message}`
          }
          tone={permission.granted ? "success" : "error"}
        />
      ) : null}
    </ScrollView>
  );
}

function wellnessLabel(level: WellnessLevel | null): string {
  if (level === WellnessLevel.Critical) {
    return "Alerta critico";
  }

  if (level === WellnessLevel.Attention) {
    return "Acompanhar com atencao";
  }

  return "Bem-estar estavel";
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: spacing.md
  },
  container: {
    backgroundColor: colors.background,
    flex: 1
  },
  content: {
    gap: spacing.md,
    padding: spacing.lg
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md
  },
  header: {
    gap: spacing.xs
  },
  loadingBox: {
    alignItems: "center",
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl
  },
  loadingText: {
    color: colors.muted
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    flex: 1,
    justifyContent: "center",
    minHeight: 48
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "800"
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    justifyContent: "center",
    minHeight: 48
  },
  secondaryButtonText: {
    color: colors.primary,
    fontWeight: "800"
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900"
  }
});
