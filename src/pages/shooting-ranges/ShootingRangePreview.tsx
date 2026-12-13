import { useNavigate } from "react-router-dom"
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material"
import { RoutePath } from "../../RoutePath"

export function ShootingRangePreview(props: {
  name: string
  imageName: string
  details: string[]
  url: string
}) {
  const navigate = useNavigate()

  return (
    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
      <Card
        variant="outlined"
        sx={{
          height: "100%",
          borderRadius: 3,
          overflow: "hidden",
          transition: "transform 180ms ease, box-shadow 180ms ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: 4,
          },
        }}
      >
        <CardActionArea
          onClick={() => navigate(`/${RoutePath.ShootingRanges}/${props.url}`)}
          sx={{
            height: "100%",
            width: "100%",
            display: "flex",
            alignItems: "stretch",
            justifyContent: "flex-start",
            flexDirection: "column",
          }}
        >
          <CardMedia
            component="img"
            image={`images/pages/shooting-ranges/${props.imageName}.jpg`}
            alt={props.name}
            sx={{
              height: 190,
              objectFit: "contain",
              p: 2,
              bgcolor: "action.hover",
            }}
          />
          <Divider />
          <CardContent sx={{ width: "100%", py: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {props.name}
            </Typography>
          </CardContent>
          <Divider />
          <List disablePadding sx={{ width: "100%" }}>
            {props.details.map((detail) => (
              <ListItem key={detail} sx={{ py: 1.25 }}>
                <ListItemText primary={detail} />
              </ListItem>
            ))}
          </List>
        </CardActionArea>
      </Card>
    </Grid>
  )
}
