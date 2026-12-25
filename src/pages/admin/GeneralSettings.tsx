import { useEffect, useState, type FormEvent } from "react"
import {
  Alert,
  Box,
  Button,
  FormControlLabel,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material"
import type { Enums } from "../../lib/database.types"
import { supabase } from "../../lib/supabase"

type ClubAlertType = Enums<"club_alert_type">

export function GeneralSettings() {
  const [type, setType] = useState<ClubAlertType>("info")
  const [title, setTitle] = useState("")
  const [detail, setDetail] = useState("")
  const [actionLink, setActionLink] = useState("")
  const [active, setActive] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    if (!supabase) {
      setError("Supabase ist nicht konfiguriert.")
      setLoading(false)
      return
    }

    void supabase
      .from("club_alerts")
      .select("*")
      .eq("location", "home")
      .maybeSingle()
      .then(({ data, error: loadError }) => {
        if (loadError) {
          setError(loadError.message)
        } else if (data) {
          setType(data.type)
          setTitle(data.title)
          setDetail(data.detail)
          setActionLink(data.action_link)
          setActive(data.active)
        }
        setLoading(false)
      })
  }, [])

  async function saveSettings(event: FormEvent) {
    event.preventDefault()
    if (!supabase) {
      setError("Supabase ist nicht konfiguriert.")
      return
    }
    if (active && !title.trim()) {
      setError("Titel ist erforderlich.")
      return
    }

    setSaving(true)
    setError(null)
    setSuccess(null)
    const { error: saveError } = await supabase.from("club_alerts").upsert(
      {
        location: "home",
        type,
        title: title.trim() || "Hinweis",
        detail: detail.trim(),
        action_link: actionLink.trim(),
        active,
      },
      { onConflict: "location" },
    )
    setSaving(false)

    if (saveError) {
      setError(saveError.message)
      return
    }

    setSuccess("Home-Hinweis wurde gespeichert.")
  }

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Typography component="h3" variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Home-Hinweis
      </Typography>
      <Box component="form" onSubmit={saveSettings}>
        <Stack spacing={2}>
          <FormControlLabel
            control={
              <Switch
                checked={active}
                onChange={(event) => setActive(event.target.checked)}
              />
            }
            label="Hinweis auf der Startseite anzeigen"
          />
          {active && (
            <>
              <TextField
                select
                label="Typ"
                value={type}
                onChange={(event) =>
                  setType(event.target.value as ClubAlertType)
                }
                fullWidth
              >
                <MenuItem value="success">Erfolg</MenuItem>
                <MenuItem value="info">Information</MenuItem>
                <MenuItem value="warning">Warnung</MenuItem>
                <MenuItem value="error">Fehler</MenuItem>
              </TextField>
              <TextField
                label="Titel"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Text"
                value={detail}
                onChange={(event) => setDetail(event.target.value)}
                multiline
                minRows={3}
                fullWidth
              />
              <TextField
                label="Link"
                value={actionLink}
                onChange={(event) => setActionLink(event.target.value)}
                fullWidth
              />
            </>
          )}
          <Button
            type="submit"
            variant="contained"
            disabled={loading || saving}
            sx={{ alignSelf: "flex-start" }}
          >
            {saving ? "Wird gespeichert..." : "Speichern"}
          </Button>
        </Stack>
      </Box>
    </Box>
  )
}
