import { Box } from "@mui/material"
import { useLocation } from "react-router-dom"
import { AppRoutes } from "./AppRoutes"

export function Main() {
  const location = useLocation()
  const isTeamsRoute = location.pathname.startsWith("/mannschaften")

  return (
    <>
      <Box sx={{ mt: 10, mb: isTeamsRoute ? 0 : 4 }}>
        <AppRoutes />
      </Box>
    </>
  )
}
