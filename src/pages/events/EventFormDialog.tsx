import { useEffect, useState, type FormEvent } from "react"
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
} from "@mui/material"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"
import dayjs, { type Dayjs } from "dayjs"
import "dayjs/locale/de"
import type { Tables } from "../../lib/database.types"
import { supabase } from "../../lib/supabase"

dayjs.locale("de")

export type ClubEvent = Tables<"club_events">

type EventFormDialogProps = {
  open: boolean
  event: ClubEvent | null
  onClose: () => void
  onSaved: () => void
}

export function EventFormDialog({
  open,
  event,
  onClose,
  onSaved,
}: EventFormDialogProps) {
  const [name, setName] = useState("")
  const [details, setDetails] = useState("")
  const [start, setStart] = useState<Dayjs | null>(dayjs().startOf("day"))
  const [end, setEnd] = useState<Dayjs | null>(null)
  const [openStart, setOpenStart] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return

    setName(event?.name ?? "")
    setDetails(event?.details ?? "")
    setStart(event ? dayjs(event.start_at) : dayjs().startOf("day"))
    setEnd(event?.end_at ? dayjs(event.end_at) : null)
    setOpenStart(event?.open_start ?? false)
    setError(null)
  }, [open, event])

  async function saveEvent(formEvent: FormEvent) {
    formEvent.preventDefault()
    if (!supabase) {
      setError("Supabase ist nicht konfiguriert.")
      return
    }
    if (!name.trim()) {
      setError("Name ist erforderlich.")
      return
    }
    if (!start) {
      setError("Startzeit ist erforderlich.")
      return
    }
    if (end && end.isBefore(start)) {
      setError("Das Ende darf nicht vor dem Start liegen.")
      return
    }

    setSaving(true)
    setError(null)
    const payload = {
      name: name.trim(),
      details: details.trim(),
      start_at: start.toISOString(),
      end_at: end?.toISOString() ?? null,
      open_start: openStart,
    }

    const result = event
      ? await supabase.from("club_events").update(payload).eq("id", event.id)
      : await supabase.from("club_events").insert(payload)

    setSaving(false)

    if (result.error) {
      setError(result.error.message)
      return
    }

    onSaved()
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="de">
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={saveEvent}>
          <DialogTitle>
            {event ? "Termin bearbeiten" : "Termin hinzufügen"}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              {error && <Alert severity="error">{error}</Alert>}
              <TextField
                label="Name"
                value={name}
                onChange={(formEvent) => setName(formEvent.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Details"
                value={details}
                onChange={(formEvent) => setDetails(formEvent.target.value)}
                multiline
                minRows={3}
                fullWidth
              />
              <DateTimePicker
                label="Start"
                value={start}
                onChange={(value) => setStart(value)}
                slotProps={{ textField: { required: true, fullWidth: true } }}
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={openStart}
                    onChange={(formEvent) =>
                      setOpenStart(formEvent.target.checked)
                    }
                  />
                }
                label="Start ab Uhrzeit"
              />
              <DateTimePicker
                label="Ende"
                value={end}
                onChange={(value) => setEnd(value)}
                slotProps={{
                  field: { clearable: true },
                  textField: { fullWidth: true },
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Abbrechen</Button>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving
                ? "Wird gespeichert..."
                : event
                  ? "Speichern"
                  : "Hinzufügen"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </LocalizationProvider>
  )
}
