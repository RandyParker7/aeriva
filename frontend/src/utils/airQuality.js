
const pollutantThresholds = {
  'PM2.5': {
    good: 15.5,
    moderate: 55.4,
    unhealthy: 150.4,
    veryUnhealthy: 250.4,
  },
  PM2_5: {
    good: 15.5,
    moderate: 55.4,
    unhealthy: 150.4,
    veryUnhealthy: 250.4,
  },
  CO: {
    good: 4000,
    moderate: 8000,
    unhealthy: 15000,
    veryUnhealthy: 30000,
  },
  NO2: {
    good: 80,
    moderate: 200,
    unhealthy: 1130,
    veryUnhealthy: 2260,
  },
  'NO₂': {
    good: 80,
    moderate: 200,
    unhealthy: 1130,
    veryUnhealthy: 2260,
  },
  SO2: {
    good: 52,
    moderate: 180,
    unhealthy: 400,
    veryUnhealthy: 800,
  },
  'SO₂': {
    good: 52,
    moderate: 180,
    unhealthy: 400,
    veryUnhealthy: 800,
  },
  O3: {
    good: 120,
    moderate: 235,
    unhealthy: 400,
    veryUnhealthy: 800,
  },
  'O₃': {
    good: 120,
    moderate: 235,
    unhealthy: 400,
    veryUnhealthy: 800,
  },
}

const qualityLevels = [
  { key: 'good', label: 'Baik', threshold: 'good' },
  { key: 'moderate', label: 'Sedang', threshold: 'moderate' },
  { key: 'unhealthy', label: 'Tidak Sehat', threshold: 'unhealthy' },
  {
    key: 'veryUnhealthy',
    label: 'Sangat Tidak Sehat',
    threshold: 'veryUnhealthy',
  },
]

export function getAirQualityRanges(pollutant) {
  const thresholds = pollutantThresholds[pollutant]

  if (!thresholds) {
    return null
  }

  let min = 0
  const ranges = qualityLevels.map((level) => {
    const max = thresholds[level.threshold]
    const range = { key: level.key, label: level.label, min, max }
    min = max
    return range
  })

  ranges.push({ key: 'hazardous', label: 'Berbahaya', min, max: null })
  return ranges
}

export function getAirQualityCategory(pollutant, concentration) {
  const thresholds = pollutantThresholds[pollutant]

  if (!thresholds || !Number.isFinite(concentration)) {
    return null
  }

  if (concentration < 0) {
    return null
  }

  for (const level of qualityLevels) {
    if (concentration <= thresholds[level.threshold]) {
      return { key: level.key, label: level.label }
    }
  }

  return { key: 'hazardous', label: 'Berbahaya' }
}