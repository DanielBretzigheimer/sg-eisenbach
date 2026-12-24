import { useEffect, useState } from "react"
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material"
import type { ClubTeam } from "./TeamFormDialog"
import { supabase } from "../../lib/supabase"

type DeleteTeamDialogProps = {
  open: boolean
  team: ClubTeam | null
  onClose: () => void
  onDeleted: () => void
}

export function DeleteTeamDialog({
  open,
  team,
  onClose,
  onDeleted,
}: DeleteTeamDialogProps) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setDeleting(false)
      setError(null)
    }
  }, [open, team])

  async function deleteTeam() {
    if (!supabase || !team) return

    setDeleting(true)
    setError(null)
    const { error: deleteError } = await supabase
      .from("club_teams")
      .delete()
      .eq("id", team.id)

    if (deleteError) {
      setDeleting(false)
      setError(deleteError.message)
      return
    }

    if (team.image_path) {
      await supabase.storage.from("team-images").remove([team.image_path])
    }

    setDeleting(false)
    onDeleted()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Mannschaft löschen?</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Typography>
          Soll <strong>{team?.name}</strong> gelöscht werden?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Abbrechen</Button>
        <Button
          color="error"
          variant="contained"
          disabled={deleting}
          onClick={() => void deleteTeam()}
        >
          {deleting ? "Wird gelöscht..." : "Löschen"}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
