/** Default side conversation titles shared by the Client and Host halves. */

/** First default title; later ones append their one-based index. */
export const SIDE_CHAT_TITLE = 'Side chat'

/** The pattern a side chat keeps until its first user message gets a generated title. */
export const SIDE_CHAT_TITLE_PATTERN = /^Side chat(?: (\d+))?$/u

/**
 * Build the default title for one creation index.
 * @param index - one-based side chat index within the source Session.
 * @returns `Side chat` for the first, `Side chat N` afterwards.
 */
export function sideChatTitleForIndex(index: number): string {
  return index <= 1 ? SIDE_CHAT_TITLE : `${SIDE_CHAT_TITLE} ${index}`
}

/**
 * Read a default title's one-based index.
 * @param title - candidate title.
 * @returns the index, or undefined when the title is not one of the defaults.
 */
export function defaultSideChatIndex(title: string | undefined): number | undefined {
  if (title === undefined) return undefined
  const match = SIDE_CHAT_TITLE_PATTERN.exec(title)
  if (match === null) return undefined
  const index = match[1]
  return index === undefined ? 1 : Number(index)
}
