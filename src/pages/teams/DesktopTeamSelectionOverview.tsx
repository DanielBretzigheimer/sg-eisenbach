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
  Typography,
} from "@mui/material"
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined"
import { TeamCategoryAccordionList } from "./TeamCategoryAccordionList"
import type {
  TeamCategoryData,
  TeamSelection,
} from "./teamData"

type DesktopTeamSelectionOverviewProps = {
  categories: readonly TeamCategoryData[]
  selectedTeam: TeamSelection
  expandedCategoryKey: string | null
  onExpandedCategoryChange: (categoryKey: string | null) => void
  onSelectTeam: (
    categoryKey: string,
    label: string,
    detail: TeamCategoryData["teams"][number]["detail"],
  ) => void
  onClose: () => void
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
        height: { md: "calc(100vh - 220px)" },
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
                  borderRadius: 3,
                  overflow: "hidden",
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
                <Box
                  sx={{
                    height: expandedCategory ? "calc(100% - 190px)" : "100%",
                    overflowY: "auto",
                  }}
                >
                  <TeamCategoryAccordionList
                    categories={props.categories}
                    selectedTeam={props.selectedTeam}
                    expandedCategoryKey={props.expandedCategoryKey}
                    onExpandedCategoryChange={props.onExpandedCategoryChange}
                    onSelectTeam={props.onSelectTeam}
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
                borderRadius: 3,
                minHeight: 420,
                position: "sticky",
                top: 0,
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography component="h2" variant="h4" sx={{ fontWeight: 700 }}>
                    {props.selectedTeam.label}
                  </Typography>
                  <IconButton
                    aria-label="Mannschaftsdetails schließen"
                    onClick={props.onClose}
                  >
                    <CloseOutlinedIcon />
                  </IconButton>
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
