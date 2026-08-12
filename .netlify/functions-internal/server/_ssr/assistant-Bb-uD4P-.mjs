import { i as __toESM } from "../_runtime.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as newThreadId, i as loadThreads, n as emptyThread, s as upsertThread } from "./assistant-threads-CCaF9OfE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistant-Bb-uD4P-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AssistantIndex() {
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		const existing = loadThreads();
		const threadId = (existing.find((t) => t.messages.length === 0) ?? existing[0])?.id ?? upsertThread(emptyThread(newThreadId()))[0].id;
		navigate({
			to: "/assistant/$threadId",
			params: { threadId },
			replace: true
		});
	}, [navigate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-[60vh] items-center justify-center text-sm text-muted-foreground",
		children: "Opening Sterling Concierge…"
	});
}
//#endregion
export { AssistantIndex as component };
