export type Language = 'fr' | 'en'

export type GovernorateId =
  | 'tunis'
  | 'ariana'
  | 'ben-arous'
  | 'manouba'
  | 'nabeul'
  | 'zaghouan'
  | 'bizerte'
  | 'beja'
  | 'jendouba'
  | 'kef'
  | 'siliana'
  | 'kairouan'
  | 'kasserine'
  | 'sidi-bouzid'
  | 'sousse'
  | 'monastir'
  | 'mahdia'
  | 'sfax'
  | 'gafsa'
  | 'tozeur'
  | 'kebili'
  | 'gabes'
  | 'medenine'
  | 'tataouine'

export type Governorate = {
  id: GovernorateId
  name: Record<Language, string>
}

export type Monument = {
  id: string
  governorateId: GovernorateId
  name: Record<Language, string>
  shortDescription: Record<Language, string>
  description: Record<Language, string>
  imageSrc?: string
  tags?: string[]
}
