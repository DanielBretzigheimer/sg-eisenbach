import type { SyntheticEvent } from "react"
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Collapse,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
  IconButton,
} from "@mui/material"
import ExpandMoreOutlinedIcon from "@mui/icons-material/ExpandMoreOutlined"
import AddOutlinedIcon from "@mui/icons-material/AddOutlined"
import type { TeamCategoryData, TeamSelection } from "./teamData"

type TeamCategoryAccordionListProps = {
  categories: readonly TeamCategoryData[]
  selectedTeam: TeamSelection | null
  expandedCategoryKey: string | null
  selectedCategoryStyleEnabled?: boolean
  onExpandedCategoryChange: (categoryKey: string | null) => void
  onSelectTeam: (
    categoryKey: string,
    label: string,
    detail: TeamCategoryData["teams"][number]["detail"],
    team?: TeamCategoryData["teams"][number]["team"],
  ) => void
  onAddTeam?: (categoryKey: string) => void
  isAdmin?: boolean
}

export function TeamCategoryAccordionList(
  props: TeamCategoryAccordionListProps,
) {
  function handleAccordionChange(categoryKey: string) {
    return (_event: SyntheticEvent, expanded: boolean) => {
      if (expanded) {
        props.onExpandedCategoryChange(categoryKey)
      }
    }
  }

  return (
    <Box sx={{ width: "100%" }}>
      {props.categories.map((category) => (
        <Accordion
          key={category.key}
          expanded={props.expandedCategoryKey === category.key}
          onChange={handleAccordionChange(category.key)}
          disableGutters
          elevation={0}
          slots={{
            transition: Collapse,
          }}
          slotProps={{
            transition: {
              timeout: {
                enter: 280,
                exit: 220,
              },
            },
          }}
          sx={{
            mb: 0,
            border:
              props.selectedCategoryStyleEnabled !== false &&
              props.selectedTeam?.categoryKey === category.key
                ? 1
                : 0,
            borderColor:
              props.selectedTeam?.categoryKey === category.key
                ? "primary.main"
                : "divider",
            overflow: "hidden",
            borderRadius:
              props.selectedCategoryStyleEnabled === false ? 0 : undefined,
            "&:before": {
              display: "none",
            },
            "&:first-of-type":
              props.selectedCategoryStyleEnabled === false
                ? {}
                : {
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                  },
            "&:last-of-type":
              props.selectedCategoryStyleEnabled === false
                ? {}
                : {
                    borderBottomLeftRadius: 12,
                    borderBottomRightRadius: 12,
                  },
          }}
        >
          <AccordionSummary
            expandIcon={
              props.expandedCategoryKey === category.key ? null : (
                <ExpandMoreOutlinedIcon />
              )
            }
            sx={{
              px: 2,
              minHeight: 64,
              "& .MuiAccordionSummary-content": {
                alignItems: "center",
                my: 1.5,
              },
            }}
          >
            <Stack
              direction="row"
              sx={{
                width: "100%",
                justifyContent: "space-between",
                alignItems: "center",
                pr: 1,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {category.title}
              </Typography>
              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center" }}
              >
                <Chip
                  size="small"
                  label={`${category.teams.length} ${
                    category.teams.length === 1 ? "Mannschaft" : "Mannschaften"
                  }`}
                  variant="outlined"
                />
                {props.isAdmin && props.onAddTeam && (
                  <IconButton
                    component="span"
                    size="small"
                    color="primary"
                    onClick={(event) => {
                      event.stopPropagation()
                      props.onAddTeam?.(category.key)
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${category.title} Mannschaft hinzufügen`}
                  >
                    <AddOutlinedIcon />
                  </IconButton>
                )}
              </Stack>
            </Stack>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              p: 0,
              animation:
                props.expandedCategoryKey === category.key
                  ? "teamAccordionEnter 280ms ease-out"
                  : "none",
              "@keyframes teamAccordionEnter": {
                "0%": {
                  opacity: 0,
                  transform: "translateY(-8px)",
                },
                "100%": {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            <List disablePadding>
              {category.teams.map((team) => (
                <ListItemButton
                  key={team.label}
                  selected={props.selectedTeam?.label === team.label}
                  onClick={() =>
                    props.onSelectTeam(
                      category.key,
                      team.label,
                      team.detail,
                      team.team,
                    )
                  }
                  sx={{ py: 1.25, px: 2.5 }}
                >
                  <ListItemText primary={team.label} />
                </ListItemButton>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  )
}
