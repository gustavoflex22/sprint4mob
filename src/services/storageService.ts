import AsyncStorage from "@react-native-async-storage/async-storage";

import { SensorReading } from "../types/app";

const HISTORY_KEY = "care_plus_sensor_history";
const LIMIT = 20;

export async function saveReading(reading: SensorReading): Promise<SensorReading[]> {
  const current = await listReadings();
  const next = [reading, ...current].slice(0, LIMIT);
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  return next;
}

export async function listReadings(): Promise<SensorReading[]> {
  const stored = await AsyncStorage.getItem(HISTORY_KEY);
  if (stored === null) {
    return [];
  }

  try {
    return JSON.parse(stored) as SensorReading[];
  } catch {
    await AsyncStorage.removeItem(HISTORY_KEY);
    return [];
  }
}

export async function clearReadings(): Promise<void> {
  await AsyncStorage.removeItem(HISTORY_KEY);
}
