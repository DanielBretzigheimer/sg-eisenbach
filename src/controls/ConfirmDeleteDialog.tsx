import { useEffect, useState } from "react"
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material"
import { LoadingButton } from "./LoadingButton"

type ConfirmDeleteDialogProps = {
  open: boolean
  title: string
  elementName: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => Promise<void>
  onClose: (deleted: boolean) => void
}

export function ConfirmDeleteDialog({
  open,
  title,
  elementName,
  confirmLabel = "Löschen",
  cancelLabel = "Abbrechen",
  onConfirm,
  onClose,
}: ConfirmDeleteDialogProps) {
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setError(null)
    }
  }, [open])

  async function confirm() {
    setError(null)
    try {
      await onConfirm()
      onClose(true)
    } catch (confirmError) {
      setError(
        confirmError instanceof Error
          ? confirmError.message
          : "Löschen fehlgeschlagen.",
      )
    }
  }

  return (
    <Dialog open={open} onClose={() => onClose(false)} fullWidth maxWidth="xs">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Typography>
          Soll <strong>{elementName}</strong> gelöscht werden?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose(false)}>{cancelLabel}</Button>
        <LoadingButton color="error" variant="contained" action={confirm}>
          {confirmLabel}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}
