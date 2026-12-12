import { useState } from "react"
import { Box, Typography, useMediaQuery } from "@mui/material"
import { teamCategories, type TeamSelection } from "./teamData"
import { TeamsOverview } from "./TeamsOverview"
import { DesktopTeamSelectionOverview } from "./DesktopTeamSelectionOverview"
import { MobileTeamDrawer } from "./MobileTeamDrawer"

export function Teams() {
  const isMobile = useMediaQuery("(max-width:899.95px)")
  const [expandedCategoryKey, setExpandedCategoryKey] = useState<string | null>(
    null,
  )
  const [selectedTeam, setSelectedTeam] = useState<TeamSelection | null>(null)

  function selectTeam(
    categoryKey: string,
    label: string,
    detail: TeamSelection["detail"],
  ) {
    setExpandedCategoryKey(categoryKey)
    setSelectedTeam({ categoryKey, label, detail })
  }

  function closeSelection() {
    setSelectedTeam(null)
    setExpandedCategoryKey(null)
  }

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Mannschaften
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Unsere aktuellen Mannschaften im Überblick.
        </Typography>
      </Box>

      {isMobile ? (
        <>
          <TeamsOverview
            categories={teamCategories}
            onSelectTeam={selectTeam}
          />
          <MobileTeamDrawer
            selectedTeam={selectedTeam}
            onClose={closeSelection}
          />
        </>
      ) : selectedTeam ? (
        <DesktopTeamSelectionOverview
          categories={teamCategories}
          selectedTeam={selectedTeam}
          expandedCategoryKey={expandedCategoryKey}
          onExpandedCategoryChange={setExpandedCategoryKey}
          onSelectTeam={selectTeam}
          onClose={closeSelection}
        />
      ) : (
        <TeamsOverview categories={teamCategories} onSelectTeam={selectTeam} />
      )}
    </Box>
  )
}
