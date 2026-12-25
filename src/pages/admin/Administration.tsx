import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material"
import ExpandMoreOutlinedIcon from "@mui/icons-material/ExpandMoreOutlined"
import { MembersManagement } from "./MembersManagement"
import { GeneralSettings } from "./GeneralSettings"

export function Administration() {
  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        Administration
      </Typography>
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreOutlinedIcon />}>
          <Typography component="h2" variant="h5" sx={{ fontWeight: 700 }}>
            Mitglieder
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 0 }}>
          <MembersManagement />
        </AccordionDetails>
      </Accordion>
      <Accordion disableGutters>
        <AccordionSummary expandIcon={<ExpandMoreOutlinedIcon />}>
          <Typography component="h2" variant="h5" sx={{ fontWeight: 700 }}>
            Allgemeine Einstellungen
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <GeneralSettings />
        </AccordionDetails>
      </Accordion>
    </Box>
  )
}
