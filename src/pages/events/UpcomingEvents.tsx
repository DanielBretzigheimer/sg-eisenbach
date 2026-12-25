import { useEffect, useState } from "react"
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material"
import AddOutlinedIcon from "@mui/icons-material/AddOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import EditOutlinedIcon from "@mui/icons-material/EditOutlined"
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined"
import dayjs, { type Dayjs } from "dayjs"
import "dayjs/locale/de"
import { useAuth } from "../../lib/auth"
import type { Tables } from "../../lib/database.types"
import { supabase } from "../../lib/supabase"
import { ConfirmDeleteDialog } from "../../controls/ConfirmDeleteDialog"
import { EventFormDialog } from "./EventFormDialog"

dayjs.locale("de")

type ClubEvent = Tables<"club_events">

type UpcomingEventsProps = {
  limit?: number
  title?: string
  adminControls?: boolean
}

function hasTime(value: Dayjs) {
  return value.hour() !== 0 || value.minute() !== 0
}

function formatClubEvent(event: ClubEvent) {
  const start = dayjs(event.start_at)
  const end = event.end_at ? dayjs(event.end_at) : null
  const startDate = start.format("DD.MM.YYYY")
  const startHasTime = hasTime(start)

  if (end) {
    const endDate = end.format("DD.MM.YYYY")
    const endHasTime = hasTime(end)

    if (!startHasTime && !endHasTime) {
      return startDate === endDate ? startDate : `${startDate} – ${endDate}`
    }

    if (!startHasTime) {
      return `${startDate} – ${endDate}${endHasTime ? `, ${end.format("HH:mm")} Uhr` : ""}`
    }

    if (!endHasTime) {
      return event.open_start
        ? `${startDate} ab ${start.format("HH:mm")} Uhr – ${endDate}`
        : `${startDate}, ${start.format("HH:mm")} Uhr – ${endDate}`
    }

    return event.open_start
      ? `${startDate} ab ${start.format("HH:mm")} Uhr – ${endDate}, ${end.format("HH:mm")} Uhr`
      : `${startDate}, ${start.format("HH:mm")} Uhr – ${endDate}, ${end.format("HH:mm")} Uhr`
  }

  if (!startHasTime) return startDate
  if (event.open_start) return `${startDate} ab ${start.format("HH:mm")} Uhr`
  return `${startDate}, ${start.format("HH:mm")} Uhr`
}

export function UpcomingEvents({
  limit,
  title = "Aktuelle Termine",
  adminControls = false,
}: UpcomingEventsProps = {}) {
  const { profile } = useAuth()
  const [events, setEvents] = useState<ClubEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<ClubEvent | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ClubEvent | null>(null)

  const isAdmin = adminControls && profile?.role === "admin"

  async function loadEvents() {
    if (!supabase) {
      setLoadError("Supabase ist nicht konfiguriert.")
      setLoading(false)
      return
    }

    setLoading(true)
    setLoadError(null)
    const { data, error } = await supabase
      .from("club_events")
      .select("*")
      .order("start_at", { ascending: true })

    if (error) {
      setLoadError(error.message)
      setEvents([])
    } else {
      setEvents(data ?? [])
    }
    setLoading(false)
  }

  useEffect(() => {
    void loadEvents()
  }, [])

  function openAddDialog() {
    setEditingEvent(null)
    setDialogOpen(true)
  }

  function openEditDialog(event: ClubEvent) {
    setEditingEvent(event)
    setDialogOpen(true)
  }

  const visibleEvents = limit ? events.slice(0, limit) : events

  return (
    <>
      <Card
        variant="outlined"
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          mb: limit ? 4 : { xs: 5, md: 7 },
        }}
      >
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack
            direction="row"
            spacing={1.5}
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <EventAvailableOutlinedIcon />
              </Box>
              <Typography component="h2" variant="h5" sx={{ fontWeight: 700 }}>
                {title}
              </Typography>
            </Stack>
            {isAdmin && (
              <Button
                variant="contained"
                startIcon={<AddOutlinedIcon />}
                onClick={openAddDialog}
              >
                Termin hinzufügen
              </Button>
            )}
          </Stack>

          {loadError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {loadError}
            </Alert>
          )}

          {loading ? (
            <Chip label="Termine werden geladen" variant="outlined" />
          ) : visibleEvents.length === 0 ? (
            <Box
              sx={{
                minHeight: 180,
                borderRadius: 2,
                border: 1,
                borderColor: "divider",
                bgcolor: "action.hover",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                px: 3,
              }}
            >
              <Chip
                label="Aktuell keine Einträge"
                variant="outlined"
                sx={{ mb: 1.5 }}
              />
              <Typography color="text.secondary">
                Neue Termine werden hier angezeigt, sobald sie feststehen.
              </Typography>
            </Box>
          ) : (
            visibleEvents.map((event) => (
              <Card
                key={event.id}
                variant="outlined"
                sx={{ borderRadius: 2, mb: 1 }}
              >
                <CardContent>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontWeight: 700 }}>
                        {event.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatClubEvent(event)}
                      </Typography>
                      {event.details && (
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          {event.details}
                        </Typography>
                      )}
                    </Box>
                    {isAdmin && (
                      <Stack direction="row" spacing={0.5}>
                        <Tooltip title="Termin bearbeiten">
                          <IconButton
                            size="small"
                            onClick={() => openEditDialog(event)}
                            aria-label={`${event.name} bearbeiten`}
                          >
                            <EditOutlinedIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Termin löschen">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => setDeleteTarget(event)}
                            aria-label={`${event.name} löschen`}
                          >
                            <DeleteOutlinedIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            ))
          )}
        </CardContent>
      </Card>
      <EventFormDialog
        open={dialogOpen}
        event={editingEvent}
        onClose={() => setDialogOpen(false)}
        onSaved={() => {
          setDialogOpen(false)
          void loadEvents()
        }}
      />
      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Termin löschen?"
        elementName={deleteTarget?.name ?? ""}
        onConfirm={async () => {
          if (!supabase || !deleteTarget) {
            throw new Error("Termin konnte nicht gefunden werden.")
          }
          const { error: deleteError } = await supabase
            .from("club_events")
            .delete()
            .eq("id", deleteTarget.id)
          if (deleteError) throw new Error(deleteError.message)
        }}
        onClose={(deleted) => {
          setDeleteTarget(null)
          if (deleted) void loadEvents()
        }}
      />
    </>
  )
}
