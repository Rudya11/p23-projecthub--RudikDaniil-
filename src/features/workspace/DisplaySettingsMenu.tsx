import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

import { useWorkspaceStore, type ViewMode } from './workspaceStore';

export function DisplaySettingsMenu() {
  const viewMode = useWorkspaceStore((state) => state.viewMode);
  const favoritesOnly = useWorkspaceStore((state) => state.favoritesOnly);
  const setViewMode = useWorkspaceStore((state) => state.setViewMode);
  const toggleFavoritesOnly = useWorkspaceStore(
    (state) => state.toggleFavoritesOnly,
  );

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button type="button" className="btn btn--secondary">
          Display settings
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="menu-content"
          aria-label="Display settings"
          align="end"
          sideOffset={6}
        >
          <DropdownMenu.Label className="menu-label">Layout</DropdownMenu.Label>
          <DropdownMenu.RadioGroup
            value={viewMode}
            onValueChange={(value) => setViewMode(value as ViewMode)}
          >
            <DropdownMenu.RadioItem className="menu-item" value="grid">
              <DropdownMenu.ItemIndicator className="menu-indicator">
                ●
              </DropdownMenu.ItemIndicator>
              Grid view
            </DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem className="menu-item" value="compact">
              <DropdownMenu.ItemIndicator className="menu-indicator">
                ●
              </DropdownMenu.ItemIndicator>
              Compact view
            </DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>

          <DropdownMenu.Separator className="menu-separator" />

          <DropdownMenu.CheckboxItem
            className="menu-item"
            checked={favoritesOnly}
            onCheckedChange={() => toggleFavoritesOnly()}
          >
            <DropdownMenu.ItemIndicator className="menu-indicator">
              ✓
            </DropdownMenu.ItemIndicator>
            Show favorites only
          </DropdownMenu.CheckboxItem>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
