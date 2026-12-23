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
import type { Tables } from "../../lib/database.types"
import { supabase } from "../../lib/supabase"

type ClubEvent = Tables<"club_events">

type DeleteEventDialogProps = {
  open: boolean
  event: ClubEvent | null
  onClose: () => void
  onDeleted: () => void
}

export function DeleteEventDialog({
  open,
  event,
  onClose,
  onDeleted,
}: DeleteEventDialogProps) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setDeleting(false)
      setError(null)
    }
  }, [open, event])

  async function deleteEvent() {
    if (!supabase || !event) return

    setDeleting(true)
    setError(null)
    const { error: deleteError } = await supabase
      .from("club_events")
      .delete()
      .eq("id", event.id)

    setDeleting(false)
    if (deleteError) {
      setError(deleteError.message)
      return
    }

    onDeleted()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Termin löschen?</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Typography>
          Soll <strong>{event?.name}</strong> gelöscht werden?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Abbrechen</Button>
        <Button
          color="error"
          variant="contained"
          disabled={deleting}
          onClick={() => void deleteEvent()}
        >
          {deleting ? "Wird gelöscht..." : "Löschen"}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
