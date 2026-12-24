import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import {
  Alert,
  Box,
  Button,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material"
import AddOutlinedIcon from "@mui/icons-material/AddOutlined"
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined"
import type { Tables } from "../../lib/database.types"
import { supabase } from "../../lib/supabase"

export type ClubTeam = Tables<"club_teams">

type TeamFormDialogProps = {
  open: boolean
  categoryKey: string
  team: ClubTeam | null
  onClose: () => void
  onSaved: () => void
}

function imageUrl(imagePath: string | null) {
  if (!imagePath || !supabase) return null
  return supabase.storage.from("team-images").getPublicUrl(imagePath).data
    .publicUrl
}

export function TeamFormDialog({
  open,
  categoryKey,
  team,
  onClose,
  onSaved,
}: TeamFormDialogProps) {
  const [name, setName] = useState("")
  const [members, setMembers] = useState<string[]>([])
  const [teamLeader, setTeamLeader] = useState("")
  const [resultLink, setResultLink] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [removeImage, setRemoveImage] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return
    setName(team?.name ?? "")
    setMembers(team?.members.length ? [...team.members] : [""])
    setTeamLeader(team?.team_leader ?? "")
    setResultLink(team?.result_link ?? "")
    setImageFile(null)
    setPreviewUrl(null)
    setRemoveImage(false)
    setError(null)
  }, [open, team])

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(imageFile)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [imageFile])

  function updateMember(index: number, value: string) {
    setMembers((current) => {
      if (current[index] === teamLeader) setTeamLeader(value)
      return current.map((member, memberIndex) =>
        memberIndex === index ? value : member,
      )
    })
  }

  function removeMember(index: number) {
    setMembers((current) => {
      if (current[index] === teamLeader) setTeamLeader("")
      return current.filter((_, memberIndex) => memberIndex !== index)
    })
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
    if (file) setRemoveImage(false)
  }

  async function saveTeam(formEvent: FormEvent) {
    formEvent.preventDefault()
    if (!supabase) {
      setError("Supabase ist nicht konfiguriert.")
      return
    }
    if (!name.trim()) {
      setError("Name ist erforderlich.")
      return
    }
    if (!teamLeader.trim()) {
      setError("Mannschaftsführer auswählen.")
      return
    }

    setSaving(true)
    setError(null)
    const cleanedMembers = members
      .map((member) => member.trim())
      .filter(Boolean)
    if (!cleanedMembers.includes(teamLeader.trim())) {
      setError("Mannschaftsführer auswählen.")
      setSaving(false)
      return
    }
    let imagePath = removeImage ? null : (team?.image_path ?? null)

    if (imageFile) {
      const extension = imageFile.name.split(".").pop()?.toLowerCase() || "jpg"
      const path = `${categoryKey}/${crypto.randomUUID()}.${extension}`
      const { error: uploadError } = await supabase.storage
        .from("team-images")
        .upload(path, imageFile, { cacheControl: "3600", upsert: false })

      if (uploadError) {
        setSaving(false)
        setError(uploadError.message)
        return
      }
      imagePath = path
    }

    const payload = {
      category_key: team?.category_key ?? categoryKey,
      name: name.trim(),
      members: cleanedMembers,
      team_leader: teamLeader.trim(),
      image_path: imagePath,
      result_link: resultLink.trim(),
    }

    const result = team
      ? await supabase.from("club_teams").update(payload).eq("id", team.id)
      : await supabase.from("club_teams").insert(payload).select("*").single()

    setSaving(false)

    if (result.error) {
      if (imageFile && imagePath) {
        await supabase.storage.from("team-images").remove([imagePath])
      }
      setError(result.error.message)
      return
    }

    if (
      team &&
      team.image_path &&
      imagePath !== team.image_path &&
      (imageFile || removeImage)
    ) {
      await supabase.storage.from("team-images").remove([team.image_path])
    }

    onSaved()
  }

  const existingPreviewUrl = team?.image_path ? imageUrl(team.image_path) : null

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={saveTeam}>
        <DialogTitle>
          {team ? "Mannschaft bearbeiten" : "Mannschaft hinzufügen"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Link zu den Ergebnissen"
              value={resultLink}
              onChange={(event) => setResultLink(event.target.value)}
              fullWidth
            />

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Mitglieder
              </Typography>
              <RadioGroup
                value={teamLeader}
                onChange={(event) => setTeamLeader(event.target.value)}
              >
                <Stack spacing={1}>
                  {members.map((member, index) => (
                    <Stack
                      key={index}
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      <Tooltip title="Als Mannschaftsführer auswählen">
                        <Radio
                          size="small"
                          value={member.trim()}
                          checked={
                            teamLeader === member.trim() && member.trim() !== ""
                          }
                          disabled={!member.trim()}
                          onChange={() => setTeamLeader(member.trim())}
                          aria-label={`${member.trim() || `Mitglied ${index + 1}`} als Mannschaftsführer auswählen`}
                        />
                      </Tooltip>
                      <TextField
                        label={`Mitglied ${index + 1}`}
                        value={member}
                        onChange={(event) =>
                          updateMember(index, event.target.value)
                        }
                        fullWidth
                      />
                      <Tooltip title="Mitglied entfernen">
                        <IconButton
                          color="error"
                          onClick={() => removeMember(index)}
                          aria-label={`Mitglied ${index + 1} entfernen`}
                        >
                          <DeleteOutlineOutlinedIcon />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  ))}
                </Stack>
              </RadioGroup>
              <Button
                startIcon={<AddOutlinedIcon />}
                onClick={() => setMembers((current) => [...current, ""])}
                sx={{ alignSelf: "flex-start", mt: 1 }}
              >
                Mitglied hinzufügen
              </Button>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Bild
              </Typography>
              {previewUrl ? (
                <CardMedia
                  component="img"
                  image={previewUrl}
                  alt="Vorschau"
                  sx={{
                    height: 220,
                    objectFit: "contain",
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    mb: 1,
                  }}
                />
              ) : existingPreviewUrl && !removeImage ? (
                <CardMedia
                  component="img"
                  image={existingPreviewUrl}
                  alt={name || "Mannschaft"}
                  sx={{
                    height: 220,
                    objectFit: "contain",
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    mb: 1,
                  }}
                />
              ) : null}
              <Stack direction="row" spacing={1}>
                <Button component="label">
                  Bild auswählen
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />
                </Button>
                {team?.image_path && !removeImage && (
                  <Button
                    color="error"
                    onClick={() => {
                      setRemoveImage(true)
                      setImageFile(null)
                    }}
                  >
                    Bild entfernen
                  </Button>
                )}
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Abbrechen</Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Wird gespeichert..." : team ? "Speichern" : "Hinzufügen"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}
