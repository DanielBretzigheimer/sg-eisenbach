import { Box, Link } from "@mui/material"
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined"
import { useNavigate } from "react-router-dom"
import { RoutePath } from "../../RoutePath"
import { PastEvents } from "../events/PastEvents"
import { UpcomingEvents } from "../events/UpcomingEvents"

export function RecentEvents() {
  const navigate = useNavigate()

  return (
    <Box>
      <UpcomingEvents limit={2} title="Nächsten Termine" />
      <Box sx={{ mb: 4 }}>
        <PastEvents limit={2} />
      </Box>
      <Link
        component="button"
        type="button"
        onClick={() => navigate(`/${RoutePath.Events}`)}
        underline="hover"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.5,
          mt: 3,
        }}
      >
        Alle Veranstaltungen
        <ArrowForwardOutlinedIcon fontSize="small" />
      </Link>
    </Box>
  )
}
