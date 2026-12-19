export const infrastructure = [
  "Solar PV",
  "Onshore wind",
  "Greenhouses",
] as const;
export type Infrastructure = (typeof infrastructure)[number];
export type District = {
  id: number;
  name: string;
  region: string;
  scores: Record<Infrastructure, number>;
};
// Synthetic data for UI testing only, not a scientific assessment of Kazakhstan.
export const districts: District[] = Array.from({ length: 17 }, (_, i) => ({
  id: i + 1,
  name: `District ${String.fromCharCode(65 + i)}`,
  region: `Example region ${(i % 5) + 1}`,
  scores: {
    "Solar PV": [
      86, 79, 72, 65, 60, 57, 54, 51, 48, 41, 75, 68, 83, 46, 63, 70, 58,
    ][i],
    "Onshore wind": [
      61, 82, 69, 74, 47, 65, 55, 67, 73, 51, 85, 63, 56, 45, 70, 62, 79,
    ][i],
    Greenhouses: [
      78, 57, 74, 82, 64, 48, 69, 55, 45, 62, 72, 85, 49, 58, 75, 63, 50,
    ][i],
  },
}));
export const scoreClass = (n: number) =>
  n >= 80
    ? "Very high"
    : n >= 70
      ? "High"
      : n >= 55
        ? "Moderate"
        : n >= 45
          ? "Low"
          : "Very low";
export const palette = ["#ddb279", "#f4df93", "#adcfa1", "#67b398", "#23745f"];
export const scoreColor = (n: number) =>
  palette[n >= 80 ? 4 : n >= 70 ? 3 : n >= 55 ? 2 : n >= 45 ? 1 : 0];
export const sources = [
  ["Global Solar Atlas", "GHI, DNI, PVOUT", "Solar potential"],
  ["Global Wind Atlas", "Wind speed, power density", "Wind potential"],
  ["ERA5 / Copernicus", "Temperature, precipitation", "Climate suitability"],
  ["Copernicus DEM / SRTM", "Elevation and slope", "Terrain constraints"],
  ["ESA WorldCover", "Land cover", "Land suitability"],
  ["OpenStreetMap", "Roads and power lines", "Infrastructure proximity"],
  ["HydroRIVERS", "River network", "Water proximity"],
  ["Protected Planet", "Protected areas", "Exclusion masks"],
];
