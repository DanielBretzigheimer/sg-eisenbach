import { useNavigate } from "react-router-dom"
import { Box, Link, Typography } from "@mui/material"
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined"
import { RoutePath } from "../../RoutePath"
import { Royality } from "./Royality"

export function HistoricRoyality() {
  const nav = useNavigate()

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Link
        component="button"
        type="button"
        onClick={() => nav(`/${RoutePath.Club}`)}
        underline="hover"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2 }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        Zurück zum Verein
      </Link>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        Vergangene Könige
      </Typography>
      <Royality
        year="2025"
        image={{
          src: "images/pages/events/2025/royal-shooting/royal-family.jpg",
          caption:
            "v. Links: 1 .SM W. Heß, 2. Ritter C. Otterstedt, Königin A. Pamp-Janson, 1. Ritter A. Hepp, 2. Jugendritter S. Horlebein, Jugendkönig N. Berger, 1. Jugendritter A. Graf",
        }}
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
      <Royality
        year="2024"
        image={{
          src: "images/pages/events/2024/royal-shooting/royal-family.jpg",
          caption:
            "v. Links: 1 .SM W. Heß, 2. Ritter H. Berninger, 1. Jugendritter P. Parsch, König M. Schott, 1. Ritter S. Schott, Jugendleiter D. Bretzigheimer, 2. Jugendritter A. Graf, Robin Hood F. Stöberl, Jugendkönig O. Schlett",
        }}
        adult={{
          king: "Manuel Schott",
          firstKnight: "Sandra Schott",
          secondKnight: "Helmut Berninger",
          robinHood: "Franz Stöberl",
        }}
        youth={{
          king: "Oskar Schlett",
          firstKnight: "Paul Parsch",
          secondKnight: "Amelie Graf",
        }}
      />
      <Royality
        year="2023"
        image={{
          src: "images/pages/events/2023/royal-shooting/royal-family.jpg",
          caption:
            "v.l.n.r: Manuel Schott, Frank Sam, Jaroslav Rücker, Norber Börner, Wolfgang Heß vorne: Oskar Schlett, Maksim Kaiser, Henri Graf",
        }}
        adult={{
          king: "Jaroslav Rücker",
          firstKnight: "Frank Sam",
          secondKnight: "Norber Börner",
          robinHood: "Karl-Heinz Muschik",
        }}
        youth={{
          king: "Maksim Kaiser",
          firstKnight: "Oskar Schlett",
          secondKnight: "Henri Graf",
        }}
      />
      <Royality
        year="2022"
        image={{
          src: "images/pages/events/2022/royal-shooting/royal-family.jpg",
          caption:
            "v.l.n.r: Wolfgang Heß, Gerhard Heß, Lucas Köttig, Tobias Bachmann, Manuel Schott, Daniel Bretzigheimer vorne: Maksim Kaiser, Henri Graf, Amelie Graf",
        }}
        adult={{
          king: "Lucas Köttig",
          firstKnight: "Gerhard Heß",
          secondKnight: "Justus Sievering",
          robinHood: "Tobias Bachmann",
        }}
        youth={{
          king: "Henri Graf",
          firstKnight: "Maksim Kaiser",
          secondKnight: "Amelie Graf",
        }}
      />
      <Royality
        year="2021"
        image={{
          src: "images/pages/club/royality/royality-2021.jpg",
          caption:
            "v.l.n.r. Manuel Schott, Lucas Köttig, Angela Hepp, Daniel Bretzigheimer, Lucas Wollmann, Henri Graf, Wolfgang Heß, Josi Raguse",
        }}
        adult={{
          king: "Daniel Bretzigheimer",
          firstKnight: "Angela Hepp",
          secondKnight: "Lucas Wollmann",
        }}
        youth={{
          king: "Lucas Köttig",
          firstKnight: "Josi Raguse",
          secondKnight: "Henri Graf",
        }}
      />
      <Royality
        year="2019"
        image={{
          src: "images/pages/club/royality/royality-2020.jpg",
          caption: `hinten v.l.n.r. Manuel Schott, Bernd Müller, Norbert Börner, Hannah Kloos, Karl-Heinz Raguse, Wolfgang Hess, Willi Korn, vorne v.l.n.r. Antonia Hofmann, Paul Parsch, Amelie Mielke`,
        }}
        adult={{
          king: "Hannah Kloos",
          firstKnight: "Karl-Heinz Raguse",
          secondKnight: "Bernd Müller",
        }}
        youth={{
          king: "Paul Parsch",
          firstKnight: "Amelie Mielke",
          secondKnight: "Antonia Hofmann",
        }}
      />
    </Box>
  );
}
