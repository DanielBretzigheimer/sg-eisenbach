import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardActionArea,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined"
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined"
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined"
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined"
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined"
import { RoutePath } from "../../RoutePath";
import { Royality } from "./Royality";

export function Club() {
  const nav = useNavigate();

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Verein
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Mitgliedschaft, Tradition und Geschichte der Schützengesellschaft
          Eisenbach 1958 e.V.
        </Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 5 }}>
        {[
          {
            title: "Satzung",
            icon: <DescriptionOutlinedIcon />,
            action: () => window.open(
              "https://drive.google.com/file/d/1L8Xey6sd0iMmhM-MS_iOEmnOjOGGWKQO/view?usp=sharing",
              "_blank",
              "noopener,noreferrer",
            ),
          },
          {
            title: "Aufnahme",
            icon: <PersonAddAltOutlinedIcon />,
            action: () => nav(`/${RoutePath.Club}/join`),
          },
          {
            title: "Preis- und Königsschießen",
            icon: <EmojiEventsOutlinedIcon />,
            action: () => nav(`/${RoutePath.Club}/prize-and-king-shooting`),
          },
          {
            title: "Chronik",
            icon: <HistoryOutlinedIcon />,
            action: () => nav(`/${RoutePath.Club}/timeline`),
          },
        ].map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
              <CardActionArea
                onClick={item.action}
                sx={{ height: "100%", p: 2 }}
              >
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", justifyContent: "space-between", width: "100%" }}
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
                      {item.icon}
                    </Box>
                    <Typography sx={{ fontWeight: 700 }}>{item.title}</Typography>
                  </Stack>
                  <ArrowForwardOutlinedIcon color="action" />
                </Stack>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Royality
        image={{
          src: "images/pages/events/2025/royal-shooting/royal-family.jpg",
          caption:
            "v. Links: 1 .SM W. Heß, 2. Ritter C. Otterstedt, Königin A. Pamp-Janson, 1. Ritter A. Hepp, 2. Jugendritter S. Horlebein, Jugendkönig N. Berger, 1. Jugendritter A. Graf",
        }}
        year="2025"
        adult={{
          king: "Anke Pamp Janson",
          firstKnight: "Angela Hepp",
          secondKnight: "Christian Otterstedt",
        }}
        youth={{
          king: "Nilo Berger",
          firstKnight: "Amelie Graf",
          secondKnight: "Sophie Horlebein",
        }}
      />
      <Box sx={{ mt: 4 }}>
        <Link
          component="button"
          type="button"
          onClick={() => nav(`/${RoutePath.Club}/historic-royality`)}
          underline="hover"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          Vergangene Könige
          <ArrowForwardOutlinedIcon fontSize="small" />
        </Link>
      </Box>
    </Box>
  );
}
