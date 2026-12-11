//#region src/title.ts
/** The pattern a side chat keeps until its first user message gets a generated title. */
const SIDE_CHAT_TITLE_PATTERN = /^Side chat(?: (\d+))?$/u;
//#endregion
//#region src/index.ts
/**
* Host half of the Side chat bundle.
*
* The browser half creates side conversations and gives them a default title.
* The Host half watches those default-titled side conversations and, on their
* first user message, asks `sessionTitle` to refresh. A user-source title is
* otherwise pinned, which would keep automatic naming from ever running.
*/
/** Services required before the Host half runs. */
const inject = ["sessionTitle"];
/**
* Refresh a default-titled side chat after its first user message so the normal
* title provider can name it, then stop watching that Session.
* @param ctx - Host context carrying the title service and event bus.
*/
function apply(ctx) {
	const refreshed = /* @__PURE__ */ new Set();
	const withUserMessage = /* @__PURE__ */ new Set();
	ctx.effect(() => ctx.on("session/event", (session, event) => {
		if (session.header.origin !== "side") return;
		if (event.type === "user/message") withUserMessage.add(session.id);
		else if (event.type !== "session/title") return;
		const title = ctx.sessionTitle.get(session);
		if (title === void 0 || title.source.kind !== "user" || !SIDE_CHAT_TITLE_PATTERN.test(title.title)) return;
		if (event.type === "session/title" && !withUserMessage.has(session.id)) return;
		if (refreshed.has(session.id)) return;
		refreshed.add(session.id);
		ctx.sessionTitle.refresh(session).catch((error) => {
			ctx.logger?.warn(`side-chat-extras: automatic title refresh failed (${String(error)})`);
		});
	}), "side-chat-extras: side chat auto title");
}
//#endregion
export { apply, inject };
