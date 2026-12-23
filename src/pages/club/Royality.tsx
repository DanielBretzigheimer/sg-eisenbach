import {
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Box,
} from "@mui/material"

type RoyalityProps = {
  year: string
  image?: {
    src: string
    caption: string
  }
  adult: {
    king: string
    firstKnight: string
    secondKnight: string
    robinHood?: string
  }
  youth: {
    king: string
    firstKnight: string
    secondKnight: string
  }
}

export function Royality(props: RoyalityProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Typography
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700, mb: 2.5 }}
        >
          Königshaus {props.year}
        </Typography>
        {props.image && (
          <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
            <CardMedia
              component="img"
              image={props.image.src}
              alt={`Königshaus ${props.year}`}
              sx={{
                height: { xs: 260, md: 420 },
                objectFit: "contain",
                bgcolor: "action.hover",
              }}
            />
            <CardContent sx={{ p: 2 }}>
              <Typography variant="body2" color="text.secondary">
                {props.image.caption}
              </Typography>
            </CardContent>
          </Card>
        )}
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              Erwachsene
            </Typography>
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="overline" color="text.secondary">
                König
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {props.adult.king}
              </Typography>
            </Box>
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="overline" color="text.secondary">
                1. Ritter
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {props.adult.firstKnight}
              </Typography>
            </Box>
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="overline" color="text.secondary">
                2. Ritter
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {props.adult.secondKnight}
              </Typography>
            </Box>
            {props.adult.robinHood && (
              <Box>
                <Typography variant="overline" color="text.secondary">
                  Robin Hood
                </Typography>
                <Typography sx={{ fontWeight: 700 }}>
                  {props.adult.robinHood}
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              Jugend
            </Typography>
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="overline" color="text.secondary">
                König
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {props.youth.king}
              </Typography>
            </Box>
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="overline" color="text.secondary">
                1. Ritter
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {props.youth.firstKnight}
              </Typography>
            </Box>
            <Box>
              <Typography variant="overline" color="text.secondary">
                2. Ritter
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {props.youth.secondKnight}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}
