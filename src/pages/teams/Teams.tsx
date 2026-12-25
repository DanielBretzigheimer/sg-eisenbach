import { useEffect, useState } from "react"
import { Alert, Box, Typography, useMediaQuery } from "@mui/material"
import { teamCategories, type TeamSelection } from "./teamData"
import { TeamsOverview } from "./TeamsOverview"
import { DesktopTeamSelectionOverview } from "./DesktopTeamSelectionOverview"
import { MobileTeamDrawer } from "./MobileTeamDrawer"
import { TeamDetails } from "./TeamDetails"
import { TeamFormDialog, type ClubTeam } from "./TeamFormDialog"
import { supabase } from "../../lib/supabase"
import { useAuth } from "../../lib/auth"
import { ConfirmDeleteDialog } from "../../controls/ConfirmDeleteDialog"

export function Teams() {
  const isMobile = useMediaQuery("(max-width:899.95px)")
  const isDesktopDetail = !isMobile
  const { profile } = useAuth()
  const [expandedCategoryKey, setExpandedCategoryKey] = useState<string | null>(
    null,
  )
  const [selectedTeam, setSelectedTeam] = useState<TeamSelection | null>(null)
  const [teams, setTeams] = useState<ClubTeam[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editingTeam, setEditingTeam] = useState<ClubTeam | null>(null)
  const [addCategoryKey, setAddCategoryKey] = useState("luftgewehr")
  const [deleteTarget, setDeleteTarget] = useState<ClubTeam | null>(null)

  const isAdmin = profile?.role === "admin"

  function teamImageUrl(team: ClubTeam) {
    if (!team.image_path || !supabase) return undefined
    return supabase.storage.from("team-images").getPublicUrl(team.image_path)
      .data.publicUrl
  }

  function openEditTeam(team: ClubTeam) {
    setEditingTeam(team)
    setAddCategoryKey(team.category_key)
    setFormOpen(true)
  }

  function openDeleteTeam(team: ClubTeam) {
    setDeleteTarget(team)
  }

  function teamDetail(team: ClubTeam) {
    return (
      <TeamDetails
        title={team.name}
        members={team.members.map((name) => ({
          name,
          isLeader: name === team.team_leader,
        }))}
        teamLeader={team.team_leader}
        resultLink={team.result_link}
        imageUrl={teamImageUrl(team)}
      />
    )
  }

  async function loadTeams(preserveTeamId?: number) {
    if (!supabase) {
      setLoadError("Supabase ist nicht konfiguriert.")
      setLoading(false)
      return
    }

    setLoading(true)
    setLoadError(null)
    const { data, error } = await supabase
      .from("club_teams")
      .select("*")
      .order("name", { ascending: true })

    if (error) {
      setLoadError(error.message)
      setTeams([])
    } else {
      const nextTeams = data ?? []
      setTeams(nextTeams)

      if (preserveTeamId) {
        const preservedTeam = nextTeams.find(
          (team) => team.id === preserveTeamId,
        )
        if (preservedTeam) {
          setSelectedTeam({
            categoryKey: preservedTeam.category_key,
            label: preservedTeam.name,
            detail: teamDetail(preservedTeam),
            team: preservedTeam,
          })
        } else {
          setSelectedTeam(null)
        }
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    void loadTeams()
  }, [])

  useEffect(() => {
    if (isMobile || !selectedTeam) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobile, selectedTeam])

  const dynamicCategories = teamCategories.map((category) => ({
    ...category,
    teams: teams
      .filter((team) => team.category_key === category.key)
      .map((team) => ({
        label: team.name,
        detail: teamDetail(team),
        team,
      })),
  }))

  function openAddTeam(categoryKey: string) {
    setEditingTeam(null)
    setAddCategoryKey(categoryKey)
    setFormOpen(true)
  }

  function selectTeam(
    categoryKey: string,
    label: string,
    detail: TeamSelection["detail"],
    team?: ClubTeam,
  ) {
    setExpandedCategoryKey(categoryKey)
    setSelectedTeam({ categoryKey, label, detail, team })
  }

  function closeSelection() {
    setSelectedTeam(null)
    setExpandedCategoryKey(null)
  }

  return (
    <Box
      sx={{
        py: { xs: 2, md: 4 },
        height: {
          md:
            isDesktopDetail && selectedTeam ? "calc(100vh - 104px)" : undefined,
        },
        display: { md: isDesktopDetail && selectedTeam ? "flex" : undefined },
        flexDirection: { md: "column" },
        overflow: {
          md: isDesktopDetail && selectedTeam ? "hidden" : undefined,
        },
      }}
    >
      <Box sx={{ mb: 4, flexShrink: 0 }}>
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
            categories={dynamicCategories}
            onSelectTeam={selectTeam}
            onAddTeam={isAdmin ? openAddTeam : undefined}
            isAdmin={isAdmin}
          />
          <MobileTeamDrawer
            selectedTeam={selectedTeam}
            onClose={closeSelection}
            isAdmin={isAdmin}
            onEditTeam={openEditTeam}
            onDeleteTeam={openDeleteTeam}
          />
        </>
      ) : selectedTeam ? (
        <Box sx={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
          <DesktopTeamSelectionOverview
            categories={dynamicCategories}
            selectedTeam={selectedTeam}
            expandedCategoryKey={expandedCategoryKey}
            onExpandedCategoryChange={setExpandedCategoryKey}
            onSelectTeam={selectTeam}
            onClose={closeSelection}
            onAddTeam={isAdmin ? openAddTeam : undefined}
            isAdmin={isAdmin}
            onEditTeam={openEditTeam}
            onDeleteTeam={openDeleteTeam}
          />
        </Box>
      ) : (
        <TeamsOverview
          categories={dynamicCategories}
          onSelectTeam={selectTeam}
          onAddTeam={isAdmin ? openAddTeam : undefined}
          isAdmin={isAdmin}
        />
      )}
      {loading && (
        <Alert severity="info" sx={{ mt: 2 }}>
          Mannschaften werden geladen...
        </Alert>
      )}
      {loadError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {loadError}
        </Alert>
      )}
      <TeamFormDialog
        open={formOpen}
        categoryKey={addCategoryKey}
        team={editingTeam}
        onClose={() => setFormOpen(false)}
        onSaved={() => {
          const preservedTeamId = editingTeam?.id
          setFormOpen(false)
          setEditingTeam(null)
          void loadTeams(preservedTeamId)
        }}
      />
      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Mannschaft löschen?"
        elementName={deleteTarget?.name ?? ""}
        onConfirm={async () => {
          if (!supabase || !deleteTarget) {
            throw new Error("Mannschaft konnte nicht gefunden werden.")
          }
          const { error: deleteError } = await supabase
            .from("club_teams")
            .delete()
            .eq("id", deleteTarget.id)
          if (deleteError) throw new Error(deleteError.message)
          if (deleteTarget.image_path) {
            await supabase.storage
              .from("team-images")
              .remove([deleteTarget.image_path])
          }
        }}
        onClose={(deleted) => {
          setDeleteTarget(null)
          if (deleted) {
            closeSelection()
            void loadTeams()
          }
        }}
      />
    </Box>
  )
}
