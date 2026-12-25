import { useNavigate } from "react-router-dom"
import { Alert, AlertTitle, IconButton, Tooltip } from "@mui/material"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"

type HomeAlertProps = {
  title: string
  content: string
  action: {
    /**
     * May be a route path, an element id, or an external url.
     */
    target: string
  }
}

export function HomeAlert(props: HomeAlertProps) {
  const navigate = useNavigate()

  return (
    <Alert
      severity="info"
      variant="outlined"
      sx={{
        borderRadius: 3,
      }}
      action={
        <Tooltip title="Weitere Informationen">
          <IconButton
            color="inherit"
            size="small"
            aria-label="Weitere Informationen"
            onClick={() => {
              if (props.action.target.startsWith("http")) {
                window.open(
                  props.action.target,
                  "_blank",
                  "noopener,noreferrer",
                )
                return
              }

              if (props.action.target.startsWith("/")) {
                navigate(props.action.target)
                return
              }

              document
                .getElementById(props.action.target)
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }}
          >
            <InfoOutlinedIcon />
          </IconButton>
        </Tooltip>
      }
    >
      <AlertTitle>{props.title}</AlertTitle>
      {props.content}
    </Alert>
  )
}
