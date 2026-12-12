import type { ReactNode } from "react"
import { AirRifleOne } from "./air-rifle/AirRifleOne"
import { AirRifleTwo } from "./air-rifle/AirRifleTwo"
import { AirRifleThree } from "./air-rifle/AirRifleThree"
import { AirRifleFour } from "./air-rifle/AirRifleFour"
import { AirPistolOne } from "./air-pistol/AirPistolOne"
import { SportPistolTwo } from "./sport-pistol/SportPistolTwo"
import { SportPistolThree } from "./sport-pistol/SportPistolThree"
import { NineMMOne } from "./9mm/NineMMOne"
import { NineMMTwo } from "./9mm/NineMMTwo"

export type TeamSelection = {
  categoryKey: string
  label: string
  detail: ReactNode
}

export type TeamCategoryData = {
  key: string
  title: string
  imageSrc: string
  teams: readonly {
    label: string
    detail: ReactNode
  }[]
}

export const teamCategories: readonly TeamCategoryData[] = [
  {
    key: "luftgewehr",
    title: "Luftgewehr",
    imageSrc: "images/pages/teams/air-rifle.png",
    teams: [
      { label: "Luftgewehr 1", detail: <AirRifleOne /> },
      { label: "Luftgewehr 2", detail: <AirRifleTwo /> },
      { label: "Luftgewehr 3", detail: <AirRifleThree /> },
      { label: "Luftgewehr 4", detail: <AirRifleFour /> },
    ],
  },
  {
    key: "luftpistole",
    title: "Luftpistole",
    imageSrc: "images/pages/teams/air-pistol.png",
    teams: [
      { label: "Luftpistole 1", detail: <AirPistolOne /> },
    ],
  },
  {
    key: "sportpistole",
    title: "Sportpistole",
    imageSrc: "images/pages/teams/sport-pistol.png",
    teams: [
      { label: "Sportpistole 2", detail: <SportPistolTwo /> },
      { label: "Sportpistole 3", detail: <SportPistolThree /> },
    ],
  },
  {
    key: "gebrauchspistole",
    title: "Gebrauchspistole",
    imageSrc: "images/pages/teams/9mm.png",
    teams: [
      { label: "Gebrauchspistole 1", detail: <NineMMOne /> },
      { label: "Gebrauchspistole 2", detail: <NineMMTwo /> },
    ],
  },
]
