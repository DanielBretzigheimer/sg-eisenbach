import { Box, CircularProgress, Typography } from "@mui/material"
import { ToolbarButton, ToolbarButtonProps } from "@mui/x-data-grid"
import {
  cloneElement,
  isValidElement,
  ReactElement,
  useEffect,
  useRef,
  useState,
} from "react"

export function ToolbarLoadingButton({
  iconLabel,
  ...props
}: Omit<ToolbarButtonProps, "ref"> & {
  onClick: () => Promise<void> | void
  iconLabel?: string
}) {
  const [loading, setLoading] = useState(false)
  const unmounted = useRef(false)
  const childWithSmallFontSize = isValidElement(props.children)
    ? cloneElement(props.children as ReactElement<{ fontSize?: string }>, {
        fontSize: "small",
      })
    : props.children

  async function onClick() {
    setLoading(true)
    try {
      await props.onClick()
    } finally {
      if (!unmounted.current) setLoading(false)
    }
  }

  useEffect(() => {
    unmounted.current = false
    return () => {
      unmounted.current = true
    }
  }, [])

  return (
    <ToolbarButton {...props} onClick={onClick}>
      <Box
        sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        <Box
          sx={{ position: "relative", display: "flex", alignItems: "center" }}
        >
          {loading && (
            <Box
              sx={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
              }}
            >
              <CircularProgress size={20} />
            </Box>
          )}
          <Box
            sx={{ display: "flex", visibility: loading ? "hidden" : "visible" }}
          >
            {childWithSmallFontSize}
          </Box>
        </Box>
        {iconLabel && (
          <Typography variant="caption" sx={{ mt: 0.5 }}>
            {iconLabel}
          </Typography>
        )}
      </Box>
    </ToolbarButton>
  )
}
