import type { ReactNode } from "react"
import type { Tables } from "../../lib/database.types"

export type ClubTeam = Tables<"club_teams">

export type TeamSelection = {
  categoryKey: string
  label: string
  detail: ReactNode
  team?: ClubTeam
}

export type TeamCategoryData = {
  key: string
  title: string
  imageSrc: string
  teams: readonly {
    label: string
    detail: ReactNode
    team?: ClubTeam
  }[]
}

export const teamCategories: readonly TeamCategoryData[] = [
  {
    key: "luftgewehr",
    title: "Luftgewehr",
    imageSrc: "images/pages/teams/air-rifle.png",
    teams: [],
  },
  {
    key: "luftpistole",
    title: "Luftpistole",
    imageSrc: "images/pages/teams/air-pistol.png",
    teams: [],
  },
  {
    key: "sportpistole",
    title: "Sportpistole",
    imageSrc: "images/pages/teams/sport-pistol.png",
    teams: [],
  },
  {
    key: "gebrauchspistole",
    title: "Gebrauchspistole",
    imageSrc: "images/pages/teams/9mm.png",
    teams: [],
  },
]
