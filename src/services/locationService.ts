import * as Location from "expo-location";

import { NativeLocation, PermissionState } from "../types/app";

export async function requestCurrentLocation(): Promise<{
  permission: PermissionState;
  location: NativeLocation | null;
}> {
  const permissionResult = await Location.requestForegroundPermissionsAsync();

  if (!permissionResult.granted) {
    return {
      permission: {
        granted: false,
        canAskAgain: permissionResult.canAskAgain,
        message: "Permissao de localizacao negada. Alertas preventivos ficarao sem contexto regional."
      },
      location: null
    };
  }

  const current = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced
  });

  return {
    permission: {
      granted: true,
      canAskAgain: permissionResult.canAskAgain,
      message: "Localizacao autorizada."
    },
    location: {
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
      capturedAt: new Date(current.timestamp).toISOString()
    }
  };
}
