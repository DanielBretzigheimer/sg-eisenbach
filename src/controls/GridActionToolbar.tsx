import {
  ColumnsPanelTrigger,
  FilterPanelTrigger,
  ToolbarButton,
  useGridApiContext,
  useGridRootProps,
} from "@mui/x-data-grid"
import { GridToolbar } from "@mui/x-data-grid/internals"
import { ToolbarLoadingButton } from "./ToolbarLoadingButton"

export type GridToolbarButton = {
  label: string
  onClick: () => Promise<void> | void
  icon: React.ReactNode
  disabled?: boolean
  iconLabel?: string
}

export function GridActionToolbar(props: {
  actions: GridToolbarButton[]
  showQuickFilter?: boolean
}) {
  const apiRef = useGridApiContext()
  const rootProps = useGridRootProps()

  const Tooltip = rootProps.slots.baseTooltip
  const Badge = rootProps.slots.baseBadge
  const ColumnSelectorIcon = rootProps.slots.columnSelectorIcon
  const FilterIcon = rootProps.slots.openFilterButtonIcon

  return (
    <GridToolbar
      showQuickFilter={props.showQuickFilter}
      mainControls={
        <>
          {props.actions.map((action) => (
            <Tooltip key={action.label} title={action.label}>
              <span>
                <ToolbarLoadingButton
                  disabled={action.disabled}
                  onClick={action.onClick}
                  iconLabel={action.iconLabel}
                >
                  {action.icon}
                </ToolbarLoadingButton>
              </span>
            </Tooltip>
          ))}
          {!rootProps.disableColumnSelector && (
            <Tooltip title={apiRef.current.getLocaleText("toolbarColumns")}>
              <ColumnsPanelTrigger render={<ToolbarButton />}>
                <ColumnSelectorIcon fontSize="small" />
              </ColumnsPanelTrigger>
            </Tooltip>
          )}
          {!rootProps.disableColumnFilter && (
            <Tooltip title={apiRef.current.getLocaleText("toolbarFilters")}>
              <FilterPanelTrigger
                render={(triggerProps, state) => (
                  <ToolbarButton
                    {...(triggerProps as unknown as Record<string, unknown>)}
                    color={state.filterCount > 0 ? "primary" : "default"}
                  >
                    <Badge
                      badgeContent={state.filterCount}
                      color="primary"
                      variant="dot"
                    >
                      <FilterIcon fontSize="small" />
                    </Badge>
                  </ToolbarButton>
                )}
              />
            </Tooltip>
          )}
        </>
      }
    />
  )
}
