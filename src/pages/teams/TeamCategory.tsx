import type { ReactNode } from "react"
import { Box, Card, Grid } from "@mui/material"

type TeamCategoryProps = {
  imageSrc: string
  title: string
  children?: ReactNode
}

export function TeamCategory(props: TeamCategoryProps) {
  return (
    <Grid size={{ xs: 12, md: 6, xl: 3 }}>
      <Card sx={{ height: "100%" }}>
        <Box sx={{ pl: 2, pr: 2, pt: 2 }}>
          <img
            style={{ height: "150px", objectFit: "contain" }}
            src={props.imageSrc}
          />
        </Box>
        <Box>{props.children}</Box>
      </Card>
    </Grid>
  )
}
