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
].filter((prefix) => prefix !== "Side chat").map((prefix) => prefix.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")).join("|");
/**
* Match an official localized default initial title: the bare label for the
* first local side conversation or ` (n)` for the following ones. The legacy
* English label also has its old unparenthesized `Side chat N` form.
*/
const SIDE_CHAT_TITLE_PATTERN = new RegExp(`^(?:(?:${SIDE_CHAT_TITLE_PREFIXES_PATTERN})(?: \\(\\d+\\))?|Side chat(?: \\(\\d+\\)| \\d+)?)$`, "u");
//#endregion
//#region src/title-refresh.ts
/**
* Create a title refresher that hides fork-inherited messages from the
* registered title provider while refreshing a sidechat.
* @param ctx - Host context carrying the Session title service.
* @returns a refresher with its own cleanup function.
*/
function createSideChatTitleRefresher(ctx) {
	const boundaries = /* @__PURE__ */ new WeakMap();
	const wrappers = /* @__PURE__ */ new Map();
	const currentProvider = () => {
		const registration = ctx.sessionTitle.registration;
		return registration !== void 0 && registration.closing !== true ? registration.provider : void 0;
	};
	const wrapCurrentProvider = () => {
		const provider = currentProvider();
		if (provider === void 0 || wrappers.has(provider)) return provider;
		const original = provider.generate;
		const wrapped = (request) => {
			const boundary = boundaries.get(request.session);
			if (boundary === void 0) return original.call(provider, request);
			return original.call(provider, {
				...request,
				messages: request.messages.filter((message) => message.seq >= boundary)
			});
		};
		provider.generate = wrapped;
		wrappers.set(provider, {
			original,
			wrapped
		});
		return provider;
	};
	return {
		async refresh(session) {
			const provider = wrapCurrentProvider();
			if (provider === void 0) {
				await ctx.sessionTitle.refresh(session);
				return;
			}
			boundaries.set(session, session.inheritedEventCount);
			try {
				const result = await ctx.sessionTitle.refresh(session);
				if (provider.automatic === "all-prompts" && result !== void 0) ctx.sessionTitle.rename(session, result.title);
			} finally {
				boundaries.delete(session);
			}
		},
		dispose() {
			for (const [provider, entry] of wrappers) if (provider.generate === entry.wrapped) provider.generate = entry.original;
			wrappers.clear();
		}
	};
}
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
	const titleRefresher = createSideChatTitleRefresher(ctx);
	ctx.effect(() => () => {
		titleRefresher.dispose();
	}, "sidechat-enhancements: restore title providers");
	const refreshed = /* @__PURE__ */ new WeakSet();
	ctx.effect(() => ctx.on("session/event", (session, event) => {
		if (session.header.origin !== "side" || event.type !== "user/message" || event.data.source.kind !== "user") return;
		if (!event.data.content.some((block) => block.type === "text" && block.text.trim().length > 0)) return;
		if (refreshed.has(session)) return;
		const title = ctx.sessionTitle.get(session);
		if (title === void 0 || title.source.kind !== "user" || !SIDE_CHAT_TITLE_PATTERN.test(title.title)) return;
		refreshed.add(session);
		titleRefresher.refresh(session).catch((error) => {
			ctx.logger.warn(`sidechat-enhancements: automatic title refresh failed (${String(error)})`);
		});
	}), "sidechat-enhancements: side chat auto title");
}
//#endregion
export { apply, inject };
