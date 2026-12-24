import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Fade,
  Grid,
  IconButton,
  Slide,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material"
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined"
import EditOutlinedIcon from "@mui/icons-material/EditOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import { TeamCategoryAccordionList } from "./TeamCategoryAccordionList"
import type { TeamCategoryData, TeamSelection } from "./teamData"

type DesktopTeamSelectionOverviewProps = {
  categories: readonly TeamCategoryData[]
  selectedTeam: TeamSelection
  expandedCategoryKey: string | null
  onExpandedCategoryChange: (categoryKey: string | null) => void
  onSelectTeam: (
    categoryKey: string,
    label: string,
    detail: TeamCategoryData["teams"][number]["detail"],
    team?: TeamCategoryData["teams"][number]["team"],
  ) => void
  onClose: () => void
  onAddTeam?: (categoryKey: string) => void
  isAdmin?: boolean
  onEditTeam?: (team: NonNullable<TeamSelection["team"]>) => void
  onDeleteTeam?: (team: NonNullable<TeamSelection["team"]>) => void
}

export function DesktopTeamSelectionOverview(
  props: DesktopTeamSelectionOverviewProps,
) {
  if (!props.selectedTeam) return null

  const expandedCategory =
    props.categories.find(
      (category) => category.key === props.expandedCategoryKey,
    ) ?? null

  return (
    <Box
      sx={{
        height: "100%",
        overflow: "hidden",
      }}
    >
      <Grid container spacing={3} sx={{ alignItems: "start", height: "100%" }}>
        <Grid
          size={{ xs: 12, md: 5, lg: 4 }}
          sx={{ height: "100%", overflow: "hidden" }}
        >
          {expandedCategory && (
            <Fade in timeout={300}>
              <Card
                key={expandedCategory.key}
                variant="outlined"
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    overflowY: "auto",
                  }}
                >
                  <CardMedia
                    component="img"
                    image={expandedCategory.imageSrc}
                    alt={expandedCategory.title}
                    sx={{
                      height: 190,
                      objectFit: "contain",
                      p: 2,
                    }}
                  />
                  <TeamCategoryAccordionList
                    categories={props.categories}
                    selectedTeam={props.selectedTeam}
                    expandedCategoryKey={props.expandedCategoryKey}
                    onExpandedCategoryChange={props.onExpandedCategoryChange}
                    onSelectTeam={props.onSelectTeam}
                    onAddTeam={props.onAddTeam}
                    isAdmin={props.isAdmin}
                  />
                </Box>
              </Card>
            </Fade>
          )}
        </Grid>
        <Grid
          size={{ xs: 12, md: 7, lg: 8 }}
          sx={{ height: "100%", overflow: "hidden" }}
        >
          <Slide direction="left" in timeout={350}>
            <Card
              variant="outlined"
              sx={{
                height: "100%",
                borderRadius: 3,
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 3, md: 4 },
                  height: "100%",
                  overflowY: "auto",
                }}
              >
                <Stack
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography
                    component="h2"
                    variant="h4"
                    sx={{ fontWeight: 700 }}
                  >
                    {props.selectedTeam.label}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ alignItems: "center" }}
                  >
                    {props.isAdmin &&
                      props.selectedTeam.team &&
                      props.onEditTeam && (
                        <Tooltip title="Mannschaft bearbeiten">
                          <IconButton
                            size="small"
                            onClick={() =>
                              props.onEditTeam?.(props.selectedTeam.team!)
                            }
                            aria-label={`${props.selectedTeam.label} bearbeiten`}
                          >
                            <EditOutlinedIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                    {props.isAdmin &&
                      props.selectedTeam.team &&
                      props.onDeleteTeam && (
                        <Tooltip title="Mannschaft löschen">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() =>
                              props.onDeleteTeam?.(props.selectedTeam.team!)
                            }
                            aria-label={`${props.selectedTeam.label} löschen`}
                          >
                            <DeleteOutlinedIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                    <IconButton
                      aria-label="Mannschaftsdetails schließen"
                      onClick={props.onClose}
                    >
                      <CloseOutlinedIcon />
                    </IconButton>
                  </Stack>
                </Stack>
                <Box sx={{ "& h3": { display: "none" } }}>
                  {props.selectedTeam.detail}
                </Box>
              </CardContent>
            </Card>
          </Slide>
        </Grid>
      </Grid>
    </Box>
  )
}
