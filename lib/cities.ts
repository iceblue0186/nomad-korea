import citiesData from '@/data/cities.json'

export interface CityScores {
  overall: number
  internet: number
  costOfLiving: number
  safety: number
  englishFriendly: number
  coworking: number
  social: number
}

export interface CostDetails {
  rent1br: number
  meal: number
  coffee: number
  coworkingDay: number
}

export interface City {
  slug: string
  name: string
  nameKo: string
  gradient: string
  scores: CityScores
  costDetails: CostDetails
  pros: string[]
  cons: string[]
  summary: string
}

export function getAllCities(): City[] {
  return citiesData as City[]
}

export function getCityBySlug(slug: string): City | undefined {
  return (citiesData as City[]).find((c) => c.slug === slug)
}
