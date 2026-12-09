/**
 * Guide-card stylesheet, injected by the card itself so unmount removes it.
 *
 * Geometry and theme tokens follow the shipped guide cards (files, terminal):
 * host theme tokens only, one 56px row, secondary label for the description.
 */
export const GUIDE_CSS = `
.localDshSideChatGuide {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 56px;
  padding: 14px 20px;
  overflow: hidden;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsl-guide-entry-radius, 10px);
  background: var(--dsw-alias-bg-layer-1);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.localDshSideChatGuide:hover {
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
}
.localDshSideChatGuide:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, currentColor);
  outline-offset: -2px;
}
.localDshSideChatGuideIcon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 26px;
  height: 26px;
  color: var(--dsw-alias-label-secondary);
}
.localDshSideChatGuideText {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.localDshSideChatGuideTitle {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 1.4;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.localDshSideChatGuideDescription {
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1.4;
  white-space: nowrap;
  text-overflow: ellipsis;
}
`
