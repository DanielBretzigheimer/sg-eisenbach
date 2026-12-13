import { Box, Grid, Typography } from "@mui/material"
import { ShootingRangePreview } from "./ShootingRangePreview"

export function ShootingRanges() {
  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Schießstände
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Unsere Anlagen für Luftdruckwaffen, Feuerwaffen und Bogensport im
          Überblick.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <ShootingRangePreview
          url="10-meter"
          name="10 Meter Stand"
          imageName="10m"
          details={["Luftgewehr", "Luftpistole", "Lichtgewehr"]}
        />
        <ShootingRangePreview
          url="25-meter"
          name="25 Meter Stand"
          imageName="25m"
          details={["Sportpistole", "Gebrauchspistole", "Vorderlader"]}
        />
        <ShootingRangePreview
          url="50-meter"
          name="50 Meter Stand"
          imageName="50m"
          details={["KK-Gewehr"]}
        />
        <ShootingRangePreview
          url="bow"
          name="Bogenplatz/-halle"
          imageName="bow"
          details={["Langbogen", "Recurvebogen", "Blankbogen"]}
        />
      </Grid>
    </Box>
  )
}
