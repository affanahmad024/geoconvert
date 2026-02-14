import proj4 from 'proj4';

// Popular EPSG definitions (proj4 strings)
const EPSG_DEFS: Record<string, string> = {
  'EPSG:4326': '+proj=longlat +datum=WGS84 +no_defs +type=crs',
  'EPSG:3857': '+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs',
  'EPSG:27700': '+proj=tmerc +lat_0=49 +lon_0=-2 +k=0.9996012717 +x_0=400000 +y_0=-100000 +ellps=airy +units=m +no_defs +type=crs',
  'EPSG:2154': '+proj=lcc +lat_0=46.5 +lon_0=3 +lat_1=49 +lat_2=44 +x_0=700000 +y_0=6600000 +ellps=GRS80 +units=m +no_defs +type=crs',
  'EPSG:32633': '+proj=utm +zone=33 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32632': '+proj=utm +zone=32 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32631': '+proj=utm +zone=31 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32634': '+proj=utm +zone=34 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32635': '+proj=utm +zone=35 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32636': '+proj=utm +zone=36 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:4269': '+proj=longlat +datum=NAD83 +no_defs +type=crs',
  'EPSG:3395': '+proj=merc +lon_0=0 +k=1 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:4258': '+proj=longlat +ellps=GRS80 +no_defs +type=crs',
  'EPSG:25832': '+proj=utm +zone=32 +ellps=GRS80 +units=m +no_defs +type=crs',
  'EPSG:25833': '+proj=utm +zone=33 +ellps=GRS80 +units=m +no_defs +type=crs',
  'EPSG:2056': '+proj=somerc +lat_0=46.9524056 +lon_0=7.43958333 +k_0=1 +x_0=2600000 +y_0=1200000 +ellps=bessel +units=m +no_defs +type=crs',
  'EPSG:28992': '+proj=sterea +lat_0=52.1561605555556 +lon_0=5.38763888888889 +k=0.9999079 +x_0=155000 +y_0=463000 +ellps=bessel +units=m +no_defs +type=crs',
  'EPSG:31468': '+proj=tmerc +lat_0=0 +lon_0=12 +k=1 +x_0=4500000 +y_0=0 +datum=potsdam +units=m +no_defs +type=crs',
  'EPSG:3035': '+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +units=m +no_defs +type=crs',
  'EPSG:3034': '+proj=lcc +lat_0=52 +lon_0=10 +lat_1=35 +lat_2=65 +x_0=4000000 +y_0=2800000 +ellps=GRS80 +units=m +no_defs +type=crs',
  'EPSG:4167': '+proj=longlat +ellps=GRS80 +no_defs +type=crs',
  'EPSG:2193': '+proj=tmerc +lat_0=0 +lon_0=173 +k=0.9996 +x_0=1600000 +y_0=10000000 +ellps=GRS80 +units=m +no_defs +type=crs',
  'EPSG:32617': '+proj=utm +zone=17 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32618': '+proj=utm +zone=18 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32610': '+proj=utm +zone=10 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32611': '+proj=utm +zone=11 +datum=WGS84 +units=m +no_defs +type=crs',
  'EPSG:32616': '+proj=utm +zone=16 +datum=WGS84 +units=m +no_defs +type=crs',
};

// Register all definitions
Object.entries(EPSG_DEFS).forEach(([code, def]) => {
  proj4.defs(code, def);
});

export interface EPSGEntry {
  code: string;
  name: string;
  area: string;
  type: string;
  unit: string;
}

export const EPSG_DATABASE: EPSGEntry[] = [
  { code: '4326', name: 'WGS 84', area: 'World', type: 'Geographic 2D', unit: 'degrees' },
  { code: '3857', name: 'Web Mercator', area: 'World', type: 'Projected', unit: 'meters' },
  { code: '27700', name: 'British National Grid', area: 'United Kingdom', type: 'Projected', unit: 'meters' },
  { code: '2154', name: 'RGF93 / Lambert-93', area: 'France', type: 'Projected', unit: 'meters' },
  { code: '32633', name: 'WGS 84 / UTM Zone 33N', area: 'Central Europe', type: 'Projected', unit: 'meters' },
  { code: '32632', name: 'WGS 84 / UTM Zone 32N', area: 'Western Europe', type: 'Projected', unit: 'meters' },
  { code: '32631', name: 'WGS 84 / UTM Zone 31N', area: 'Western Europe', type: 'Projected', unit: 'meters' },
  { code: '32634', name: 'WGS 84 / UTM Zone 34N', area: 'Eastern Europe', type: 'Projected', unit: 'meters' },
  { code: '32635', name: 'WGS 84 / UTM Zone 35N', area: 'Eastern Europe', type: 'Projected', unit: 'meters' },
  { code: '32636', name: 'WGS 84 / UTM Zone 36N', area: 'Eastern Europe / Middle East', type: 'Projected', unit: 'meters' },
  { code: '4269', name: 'NAD83', area: 'North America', type: 'Geographic 2D', unit: 'degrees' },
  { code: '3395', name: 'World Mercator', area: 'World', type: 'Projected', unit: 'meters' },
  { code: '4258', name: 'ETRS89', area: 'Europe', type: 'Geographic 2D', unit: 'degrees' },
  { code: '25832', name: 'ETRS89 / UTM Zone 32N', area: 'Europe', type: 'Projected', unit: 'meters' },
  { code: '25833', name: 'ETRS89 / UTM Zone 33N', area: 'Europe', type: 'Projected', unit: 'meters' },
  { code: '2056', name: 'CH1903+ / LV95', area: 'Switzerland', type: 'Projected', unit: 'meters' },
  { code: '28992', name: 'Amersfoort / RD New', area: 'Netherlands', type: 'Projected', unit: 'meters' },
  { code: '31468', name: 'DHDN / 3-degree Gauss-Kruger Zone 4', area: 'Germany', type: 'Projected', unit: 'meters' },
  { code: '3035', name: 'ETRS89-extended / LAEA Europe', area: 'Europe', type: 'Projected', unit: 'meters' },
  { code: '3034', name: 'ETRS89-extended / LCC Europe', area: 'Europe', type: 'Projected', unit: 'meters' },
  { code: '4167', name: 'NZGD2000', area: 'New Zealand', type: 'Geographic 2D', unit: 'degrees' },
  { code: '2193', name: 'NZGD2000 / NZTM', area: 'New Zealand', type: 'Projected', unit: 'meters' },
  { code: '32617', name: 'WGS 84 / UTM Zone 17N', area: 'North America', type: 'Projected', unit: 'meters' },
  { code: '32618', name: 'WGS 84 / UTM Zone 18N', area: 'North America', type: 'Projected', unit: 'meters' },
  { code: '32610', name: 'WGS 84 / UTM Zone 10N', area: 'North America - West Coast', type: 'Projected', unit: 'meters' },
  { code: '32611', name: 'WGS 84 / UTM Zone 11N', area: 'North America - West', type: 'Projected', unit: 'meters' },
  { code: '32616', name: 'WGS 84 / UTM Zone 16N', area: 'North America - Central', type: 'Projected', unit: 'meters' },
];

export const POPULAR_PRESETS: EPSGEntry[] = [
  EPSG_DATABASE[0],  // WGS 84
  EPSG_DATABASE[1],  // Web Mercator
  EPSG_DATABASE[2],  // British National Grid
  EPSG_DATABASE[3],  // Lambert 93
  EPSG_DATABASE[4],  // UTM Zone 33N
  EPSG_DATABASE[10], // NAD83
  EPSG_DATABASE[11], // World Mercator
];

export function searchEPSG(query: string): EPSGEntry[] {
  if (!query.trim()) return EPSG_DATABASE;
  const q = query.toLowerCase().trim();
  return EPSG_DATABASE.filter(e =>
    e.code.includes(q) ||
    e.name.toLowerCase().includes(q) ||
    e.area.toLowerCase().includes(q) ||
    `epsg:${e.code}`.includes(q)
  ).sort((a, b) => {
    // Exact code match first
    if (a.code === q) return -1;
    if (b.code === q) return 1;
    // Starts with query next
    if (a.name.toLowerCase().startsWith(q)) return -1;
    if (b.name.toLowerCase().startsWith(q)) return 1;
    return 0;
  });
}

export interface TransformResult {
  original: Record<string, unknown>;
  outputX: number;
  outputY: number;
  error?: string;
  rowIndex: number;
}

export function transformCoordinates(
  data: Record<string, unknown>[],
  xCol: string,
  yCol: string,
  sourceCRS: string,
  targetCRS: string
): { results: TransformResult[]; successCount: number; errorCount: number } {
  const srcProj = `EPSG:${sourceCRS}`;
  const tgtProj = `EPSG:${targetCRS}`;
  const results: TransformResult[] = [];
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    const x = parseFloat(String(row[xCol]));
    const y = parseFloat(String(row[yCol]));

    if (isNaN(x) || isNaN(y)) {
      results.push({ original: row, outputX: NaN, outputY: NaN, error: `Non-numeric value at row ${i + 1}`, rowIndex: i });
      errorCount++;
      continue;
    }

    try {
      const [outX, outY] = proj4(srcProj, tgtProj, [x, y]);
      results.push({ original: row, outputX: outX, outputY: outY, rowIndex: i });
      successCount++;
    } catch {
      results.push({ original: row, outputX: NaN, outputY: NaN, error: `Transform failed at row ${i + 1}`, rowIndex: i });
      errorCount++;
    }
  }

  return { results, successCount, errorCount };
}

/** Parse DMS string to decimal degrees */
export function parseDMS(dms: string): number | null {
  const regex = /(-?\d+)[°\s]+(\d+)['\s]+([0-9.]+)["\s]*([NSEW])?/i;
  const m = dms.match(regex);
  if (!m) return null;
  let deg = parseInt(m[1]) + parseInt(m[2]) / 60 + parseFloat(m[3]) / 3600;
  if (m[4] && (m[4].toUpperCase() === 'S' || m[4].toUpperCase() === 'W')) deg = -deg;
  return deg;
}
