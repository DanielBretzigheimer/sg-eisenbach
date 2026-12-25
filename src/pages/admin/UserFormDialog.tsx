import { useEffect, useState, type FormEvent } from "react"
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker } from "@mui/x-date-pickers/DatePicker"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"
import dayjs, { type Dayjs } from "dayjs"
import "dayjs/locale/de"
import type { AppUserProfile, AppUserRole } from "../../lib/auth"
import { supabase } from "../../lib/supabase"

dayjs.locale("de")

export type CreateUserResult = {
  temporaryPassword: string
  email: string
}

type UserFormDialogProps = {
  open: boolean
  user: AppUserProfile | null
  onClose: () => void
  onSaved: (created?: CreateUserResult) => void
}

export function UserFormDialog({
  open,
  user,
  onClose,
  onSaved,
}: UserFormDialogProps) {
  const [firstname, setFirstname] = useState("")
  const [lastname, setLastname] = useState("")
  const [birthday, setBirthday] = useState<Dayjs | null>(null)
  const [mail, setMail] = useState("")
  const [role, setRole] = useState<AppUserRole>("member")
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return
    setFirstname(user?.firstname ?? "")
    setLastname(user?.lastname ?? "")
    setBirthday(user?.birthday ? dayjs(user.birthday) : null)
    setMail(user?.mail ?? "")
    setRole(user?.role ?? "member")
    setError(null)
  }, [open, user])

  async function saveUser(event: FormEvent) {
    event.preventDefault()
    if (!supabase) {
      setError("Supabase ist nicht konfiguriert.")
      return
    }
    if (!firstname.trim() || !lastname.trim() || !mail.trim()) {
      setError("Vorname, Nachname und E-Mail sind erforderlich.")
      return
    }

    setSaving(true)
    setError(null)

    const { data, error: functionError } = await supabase.functions.invoke(
      "create-app-user",
      {
        body: {
          operation: user ? "update" : "create",
          userId: user?.id,
          firstname: firstname.trim(),
          lastname: lastname.trim(),
          birthday: birthday?.format("YYYY-MM-DD") ?? null,
          mail: mail.trim(),
          role,
        },
      },
    )

    setSaving(false)
    if (functionError) {
      setError(functionError.message)
      return
    }

    onSaved(user ? undefined : (data as CreateUserResult))
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="de">
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={saveUser}>
          <DialogTitle>
            {user ? "Mitglied bearbeiten" : "Mitglied hinzufügen"}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              {error && <Alert severity="error">{error}</Alert>}
              <TextField
                label="Vorname"
                value={firstname}
                onChange={(event) => setFirstname(event.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Nachname"
                value={lastname}
                onChange={(event) => setLastname(event.target.value)}
                required
                fullWidth
              />
              <DatePicker
                label="Geburtstag"
                value={birthday}
                onChange={(value) => setBirthday(value)}
                slotProps={{ textField: { fullWidth: true } }}
              />
              <TextField
                label="E-Mail"
                type="email"
                value={mail}
                onChange={(event) => setMail(event.target.value)}
                required
                fullWidth
              />
              <TextField
                select
                label="Rolle"
                value={role}
                onChange={(event) => setRole(event.target.value as AppUserRole)}
                fullWidth
              >
                <MenuItem value="member">Mitglied</MenuItem>
                <MenuItem value="reporter">Reporter</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </TextField>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Abbrechen</Button>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving
                ? "Wird gespeichert..."
                : user
                  ? "Speichern"
                  : "Hinzufügen"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </LocalizationProvider>
  )
}
