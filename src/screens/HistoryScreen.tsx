import { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { MetricCard } from "../components/MetricCard";
import { StateBanner } from "../components/StateBanner";
import { clearReadings, listReadings } from "../services/storageService";
import { colors, spacing } from "../styles";
import { SensorReading } from "../types/app";

export function HistoryScreen(): JSX.Element {
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const load = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setReadings(await listReadings());
    setIsLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  async function handleClear(): Promise<void> {
    await clearReadings();
    setReadings([]);
  }

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Carregando historico...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Historico local</Text>
        <Pressable onPress={() => void handleClear()} style={styles.clearButton}>
          <Text style={styles.clearButtonText}>Limpar</Text>
        </Pressable>
      </View>

      {readings.length === 0 ? (
        <StateBanner title="Sem dados ainda" message="Abra a tela Ao vivo para receber leituras e salvar o historico via AsyncStorage." />
      ) : (
        <FlatList
          contentContainerStyle={styles.list}
          data={readings}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.itemTitle}>{new Date(item.capturedAt).toLocaleString()}</Text>
              <View style={styles.metrics}>
                <MetricCard helper="bpm" label="Freq." value={`${item.heartRate}`} />
                <MetricCard helper="indice" label="Stress" value={`${item.stressIndex}`} />
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: "center"
  },
  clearButton: {
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  clearButtonText: {
    color: colors.danger,
    fontWeight: "800"
  },
  container: {
    backgroundColor: colors.background,
    flex: 1,
    padding: spacing.lg
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md
  },
  item: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  itemTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  list: {
    gap: spacing.md
  },
  metrics: {
    flexDirection: "row",
    gap: spacing.md
  },
  muted: {
    color: colors.muted
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "900"
  }
});
