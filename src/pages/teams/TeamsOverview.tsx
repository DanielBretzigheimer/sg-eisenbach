import { Grid, List, ListItemButton, ListItemText } from "@mui/material"
import type { TeamCategoryData } from "./teamData"
import { TeamCategory } from "./TeamCategory"

type TeamsOverviewProps = {
  categories: readonly TeamCategoryData[]
  onSelectTeam: (
    categoryKey: string,
    label: string,
    detail: TeamCategoryData["teams"][number]["detail"],
    team?: TeamCategoryData["teams"][number]["team"],
  ) => void
  onAddTeam?: (categoryKey: string) => void
  isAdmin?: boolean
}

export function TeamsOverview(props: TeamsOverviewProps) {
  return (
    <Grid container spacing={3}>
      {props.categories.map((category) => (
        <TeamCategory
          key={category.key}
          imageSrc={category.imageSrc}
          title={category.title}
          categoryKey={category.key}
          isAdmin={props.isAdmin}
          onAddTeam={props.onAddTeam}
        >
          <List disablePadding>
            {category.teams.map((team) => (
              <ListItemButton
                key={team.label}
                onClick={() =>
                  props.onSelectTeam(
                    category.key,
                    team.label,
                    team.detail,
                    team.team,
                  )
                }
                sx={{ py: 1.25 }}
              >
                <ListItemText primary={team.label} />
              </ListItemButton>
            ))}
          </List>
        </TeamCategory>
      ))}
    </Grid>
  )
}
