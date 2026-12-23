import { Box, Typography } from "@mui/material"
import { PastEvents } from "./PastEvents"
import { UpcomingEvents } from "./UpcomingEvents"

export function Events() {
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

      <UpcomingEvents adminControls />
      <PastEvents />
    </Box>
  )
}
