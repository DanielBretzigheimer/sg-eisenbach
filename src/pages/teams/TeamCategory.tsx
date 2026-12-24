import type { ReactNode } from "react"
import {
  Card,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material"
import AddOutlinedIcon from "@mui/icons-material/AddOutlined"

type TeamCategoryProps = {
  imageSrc: string
  title: string
  children?: ReactNode
  isSelected?: boolean
  fullWidth?: boolean
  categoryKey?: string
  isAdmin?: boolean
  onAddTeam?: (categoryKey: string) => void
}

export function TeamCategory(props: TeamCategoryProps) {
  const card = (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        overflow: "hidden",
        borderColor: props.isSelected ? "primary.main" : "divider",
        transition: "transform 180ms ease, box-shadow 180ms ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4,
        },
      }}
    >
      <CardMedia
        component="img"
        image={props.imageSrc}
        alt={props.title}
        sx={{
          height: 190,
          objectFit: "contain",
          p: 2,
          bgcolor: "action.hover",
        }}
      />
      <Divider />
      <CardContent sx={{ py: 2 }}>
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography component="h2" variant="h5" sx={{ fontWeight: 700 }}>
            {props.title}
          </Typography>
          {props.isAdmin && props.categoryKey && props.onAddTeam && (
            <IconButton
              size="small"
              color="primary"
              onClick={() => props.onAddTeam?.(props.categoryKey!)}
              aria-label={`${props.title} Mannschaft hinzufügen`}
            >
              <AddOutlinedIcon />
            </IconButton>
          )}
        </Stack>
      </CardContent>
      <Divider />
      {props.children}
    </Card>
  )

  if (props.fullWidth) return card

  return <Grid size={{ xs: 12, md: 6, xl: 3 }}>{card}</Grid>
}
