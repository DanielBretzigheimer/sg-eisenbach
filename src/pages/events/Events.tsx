import {
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material"
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined"
import { PastEvents } from "./PastEvents"

type Event = {
  title: string
  date: string
  time: string
  route?: string
}

export function Events() {
  const events: Event[] = [
    {
      title: "Neujahrsschießen",
      date: "01.01.2027",
      time: "09:30 Uhr",
    },
    {
      title: "Jahreshauptversammlung",
      date: "27.02.2027",
      time: "15:00 Uhr",
    },
    {
      title: "Gauschützentag",
      date: "14.03.2027",
      time: "ab 09:30 Uhr",
    },
    {
      title: "Erbsensuppenessen",
      date: "01.05.2027",
      time: "ab 11:00 Uhr",
    },
    {
      title: "Gaupokal und Königsschießen",
      date: "04.05.2027 – 13.05.2027",
      time: "",
    },
    {
      title: "Kaufmannszug",
      date: "11.06.2027",
      time: "",
    },
    {
      title: "Eisenbach sucht den Robin Hardt",
      date: "26.06.2027",
      time: "ab 15:00 Uhr",
    },
    {
      title: "Altstadtfest Obernburg",
      date: "01.08.2027",
      time: "",
    },
    {
      title: "Kerb Eisenbach",
      date: "01.10.2027 – 03.10.2027",
      time: "",
    },
    {
      title: "Königsschießen",
      date: "20.11.2027",
      time: "ab 14:00 Uhr",
    },
    {
      title: "Königsfeier",
      date: "27.11.2027",
      time: "19:00 Uhr",
    },
  ]

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Veranstaltungen
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Aktuelle Termine und Veranstaltungen der Schützengesellschaft
          Eisenbach 1958 e.V.
        </Typography>
      </Box>

      <Card
        variant="outlined"
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          mb: { xs: 5, md: 7 },
        }}
      >
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", mb: 3 }}
          >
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
              Aktuelle Termine
            </Typography>
          </Stack>

          {events.length === 0 ? (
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
            events.map((event) => (
              <Card
                key={event.title}
                variant="outlined"
                sx={{ borderRadius: 2, mb: 1 }}
              >
                <CardContent>
                  <Typography sx={{ fontWeight: 700 }}>
                    {event.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {event.date} {event.time && `– ${event.time}`}
                  </Typography>
                </CardContent>
              </Card>
            ))
          )}
        </CardContent>
      </Card>
      <PastEvents />
    </Box>
  )
}
