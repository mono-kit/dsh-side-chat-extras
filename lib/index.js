const SIDE_CHAT_TITLE_PREFIXES_PATTERN = [
	"Side conversation",
	"Side chat",
	"侧边对话",
	"サイド会話",
	"Conversación lateral",
	"Conversation latérale",
	"Seitengespräch",
	"Боковой разговор",
	"Conversa lateral"
].map((prefix) => prefix.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")).join("|");
/**
* Match an official localized default initial title: the bare label for the
* first local side conversation, ` (n)` for the following ones, or the legacy
* `Side chat N` form.
*/
const SIDE_CHAT_TITLE_PATTERN = new RegExp(`^(?:${SIDE_CHAT_TITLE_PREFIXES_PATTERN})(?: \\(\\d+\\)| \\d+)?$`, "u");
//#endregion
//#region src/index.ts
/** Services required before the Host half runs. */
const inject = ["sessionTitle"];
/**
* Refresh a default-titled side chat after its first user message so the normal
* title provider can name it, then stop watching that Session.
* @param ctx - Host context carrying the title service and event bus.
*/
function apply(ctx) {
	const refreshed = /* @__PURE__ */ new WeakSet();
	ctx.effect(() => ctx.on("session/event", (session, event) => {
		if (session.header.origin !== "side" || event.type !== "user/message") return;
		if (refreshed.has(session)) return;
		const title = ctx.sessionTitle.get(session);
		if (title === void 0 || title.source.kind !== "user" || !SIDE_CHAT_TITLE_PATTERN.test(title.title)) return;
		refreshed.add(session);
		ctx.sessionTitle.refresh(session).catch((error) => {
			ctx.logger.warn(`sidechat-enhancements: automatic title refresh failed (${String(error)})`);
		});
	}), "sidechat-enhancements: side chat auto title");
}
//#endregion
export { apply, inject };
