import { i as __toESM } from "./_runtime.mjs";
import { a as require_react, i as require_jsx_runtime, n as DefaultChatTransport, t as useChat } from "./_libs/@ai-sdk/react+[...].mjs";
import { b as useNavigate, v as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { i as Route$4 } from "./_ssr/router-BZJde6QC.mjs";
import { t as cva } from "./_libs/class-variance-authority+clsx.mjs";
import { t as Qs } from "./_libs/streamdown+[...].mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { n as CollapsibleTrigger$1, r as Root, t as CollapsibleContent$1 } from "./_libs/@radix-ui/react-collapsible+[...].mjs";
import { t as Button } from "./_ssr/button-CEcCpetl.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { t as MediaImage } from "./_ssr/media-D9ipLEPl.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { H as CircleX, L as CornerDownLeft, O as Image, T as LoaderCircle, V as Circle, W as CircleCheckBig, X as BookOpen, Z as ArrowUpRight, b as MessageSquarePlus, c as Square, et as ArrowDown, k as Images, m as Search, n as Wrench, o as Trash2, q as ChevronDown, r as Utensils, t as X, z as Clock } from "./_libs/lucide-react.mjs";
import { a as newThreadId, i as loadThreads, n as emptyThread, o as titleFor, r as getThread, s as upsertThread, t as deleteThread } from "./_ssr/assistant-threads-CCaF9OfE.mjs";
import { n as useStickToBottomContext, t as StickToBottom } from "./_libs/use-stick-to-bottom.mjs";
import { t as A } from "./_libs/@streamdown/cjk+[...].mjs";
import { t as G } from "./_libs/shiki+streamdown__code.mjs";
import { t as h } from "./_libs/@streamdown/math+[...].mjs";
import { t as f } from "./_libs/@streamdown/mermaid+[...].mjs";
import { t as nanoid } from "./_libs/nanoid.mjs";
import { t as motion } from "./_libs/motion.mjs";
import { n as createHighlighter } from "./_libs/shiki.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_threadId-B664eeBP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var concierge_mark_default = "/assets/concierge-mark-BvEGDfpz.png";
var Conversation = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickToBottom, {
	className: cn("relative flex-1 overflow-y-hidden", className),
	initial: "smooth",
	resize: "smooth",
	role: "log",
	...props
});
var ConversationContent = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickToBottom.Content, {
	className: cn("flex flex-col gap-8 p-4", className),
	...props
});
var ConversationScrollButton = ({ className, ...props }) => {
	const { isAtBottom, scrollToBottom } = useStickToBottomContext();
	const handleScrollToBottom = (0, import_react.useCallback)(() => {
		scrollToBottom();
	}, [scrollToBottom]);
	return !isAtBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		className: cn("absolute bottom-4 left-[50%] translate-x-[-50%] rounded-full dark:bg-background dark:hover:bg-muted", className),
		onClick: handleScrollToBottom,
		size: "icon",
		type: "button",
		variant: "outline",
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-4" })
	});
};
var Message = ({ className, from, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("group flex w-full max-w-[95%] flex-col gap-2", from === "user" ? "is-user ml-auto justify-end" : "is-assistant", className),
	...props
});
var MessageContent = ({ children, className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("is-user:dark flex w-fit min-w-0 max-w-full flex-col gap-2 overflow-hidden text-sm", "group-[.is-user]:ml-auto group-[.is-user]:rounded-lg group-[.is-user]:bg-secondary group-[.is-user]:px-4 group-[.is-user]:py-3 group-[.is-user]:text-foreground", "group-[.is-assistant]:text-foreground", className),
	...props,
	children
});
(0, import_react.createContext)(null);
var streamdownPlugins = {
	cjk: A,
	code: G,
	math: h,
	mermaid: f
};
var MessageResponse = (0, import_react.memo)(({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Qs, {
	className: cn("size-full [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", className),
	plugins: streamdownPlugins,
	...props
}), (prevProps, nextProps) => prevProps.children === nextProps.children && nextProps.isAnimating === prevProps.isAnimating);
MessageResponse.displayName = "MessageResponse";
function InputGroup({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "input-group",
		role: "group",
		className: cn("group/input-group border-input dark:bg-input/30 shadow-xs relative flex w-full items-center rounded-md border outline-none transition-[color,box-shadow]", "h-9 has-[>textarea]:h-auto", "has-[>[data-align=inline-start]]:[&>input]:pl-2", "has-[>[data-align=inline-end]]:[&>input]:pr-2", "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3", "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3", "has-[[data-slot=input-group-control]:focus-visible]:ring-ring has-[[data-slot=input-group-control]:focus-visible]:ring-1", "has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[[data-slot][aria-invalid=true]]:border-destructive dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40", className),
		...props
	});
}
var inputGroupAddonVariants = cva("text-muted-foreground flex h-auto cursor-text select-none items-center justify-center gap-2 py-1.5 text-sm font-medium group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4", {
	variants: { align: {
		"inline-start": "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
		"inline-end": "order-last pr-3 has-[>button]:mr-[-0.4rem] has-[>kbd]:mr-[-0.35rem]",
		"block-start": "[.border-b]:pb-3 order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5",
		"block-end": "[.border-t]:pt-3 order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5"
	} },
	defaultVariants: { align: "inline-start" }
});
function InputGroupAddon({ className, align = "inline-start", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": align,
		className: cn(inputGroupAddonVariants({ align }), className),
		onClick: (e) => {
			if (e.target.closest("button")) return;
			e.currentTarget.parentElement?.querySelector("input")?.focus();
		},
		...props
	});
}
var inputGroupButtonVariants = cva("flex items-center gap-2 text-sm shadow-none", {
	variants: { size: {
		xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
		sm: "h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5",
		"icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
		"icon-sm": "size-8 p-0 has-[>svg]:p-0"
	} },
	defaultVariants: { size: "xs" }
});
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type,
		"data-size": size,
		variant,
		className: cn(inputGroupButtonVariants({ size }), className),
		...props
	});
}
function InputGroupTextarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
		"data-slot": "input-group-control",
		className: cn("flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent", className),
		...props
	});
}
function Spinner({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
		role: "status",
		"aria-label": "Loading",
		className: cn("size-4 animate-spin", className),
		...props
	});
}
var convertBlobUrlToDataUrl = async (url) => {
	try {
		const blob = await (await fetch(url)).blob();
		return new Promise((resolve) => {
			const reader = new FileReader();
			reader.onloadend = () => resolve(reader.result);
			reader.onerror = () => resolve(null);
			reader.readAsDataURL(blob);
		});
	} catch {
		return null;
	}
};
var PromptInputController = (0, import_react.createContext)(null);
var ProviderAttachmentsContext = (0, import_react.createContext)(null);
var useOptionalPromptInputController = () => (0, import_react.useContext)(PromptInputController);
var useOptionalProviderAttachments = () => (0, import_react.useContext)(ProviderAttachmentsContext);
var LocalAttachmentsContext = (0, import_react.createContext)(null);
var usePromptInputAttachments = () => {
	const provider = useOptionalProviderAttachments();
	const context = (0, import_react.useContext)(LocalAttachmentsContext) ?? provider;
	if (!context) throw new Error("usePromptInputAttachments must be used within a PromptInput or PromptInputProvider");
	return context;
};
var LocalReferencedSourcesContext = (0, import_react.createContext)(null);
var PromptInput = ({ className, accept, multiple, globalDrop, syncHiddenInput, maxFiles, maxFileSize, onError, onSubmit, children, ...props }) => {
	const controller = useOptionalPromptInputController();
	const usingProvider = !!controller;
	const inputRef = (0, import_react.useRef)(null);
	const formRef = (0, import_react.useRef)(null);
	const [items, setItems] = (0, import_react.useState)([]);
	const files = usingProvider ? controller.attachments.files : items;
	const [referencedSources, setReferencedSources] = (0, import_react.useState)([]);
	const filesRef = (0, import_react.useRef)(files);
	(0, import_react.useEffect)(() => {
		filesRef.current = files;
	}, [files]);
	const openFileDialogLocal = (0, import_react.useCallback)(() => {
		inputRef.current?.click();
	}, []);
	const matchesAccept = (0, import_react.useCallback)((f) => {
		if (!accept || accept.trim() === "") return true;
		return accept.split(",").map((s) => s.trim()).filter(Boolean).some((pattern) => {
			if (pattern.endsWith("/*")) {
				const prefix = pattern.slice(0, -1);
				return f.type.startsWith(prefix);
			}
			return f.type === pattern;
		});
	}, [accept]);
	const addLocal = (0, import_react.useCallback)((fileList) => {
		const incoming = [...fileList];
		const accepted = incoming.filter((f) => matchesAccept(f));
		if (incoming.length && accepted.length === 0) {
			onError?.({
				code: "accept",
				message: "No files match the accepted types."
			});
			return;
		}
		const withinSize = (f) => maxFileSize ? f.size <= maxFileSize : true;
		const sized = accepted.filter(withinSize);
		if (accepted.length > 0 && sized.length === 0) {
			onError?.({
				code: "max_file_size",
				message: "All files exceed the maximum size."
			});
			return;
		}
		setItems((prev) => {
			const capacity = typeof maxFiles === "number" ? Math.max(0, maxFiles - prev.length) : void 0;
			const capped = typeof capacity === "number" ? sized.slice(0, capacity) : sized;
			if (typeof capacity === "number" && sized.length > capacity) onError?.({
				code: "max_files",
				message: "Too many files. Some were not added."
			});
			const next = [];
			for (const file of capped) next.push({
				filename: file.name,
				id: nanoid(),
				mediaType: file.type,
				type: "file",
				url: URL.createObjectURL(file)
			});
			return [...prev, ...next];
		});
	}, [
		matchesAccept,
		maxFiles,
		maxFileSize,
		onError
	]);
	const removeLocal = (0, import_react.useCallback)((id) => setItems((prev) => {
		const found = prev.find((file) => file.id === id);
		if (found?.url) URL.revokeObjectURL(found.url);
		return prev.filter((file) => file.id !== id);
	}), []);
	const addWithProviderValidation = (0, import_react.useCallback)((fileList) => {
		const incoming = [...fileList];
		const accepted = incoming.filter((f) => matchesAccept(f));
		if (incoming.length && accepted.length === 0) {
			onError?.({
				code: "accept",
				message: "No files match the accepted types."
			});
			return;
		}
		const withinSize = (f) => maxFileSize ? f.size <= maxFileSize : true;
		const sized = accepted.filter(withinSize);
		if (accepted.length > 0 && sized.length === 0) {
			onError?.({
				code: "max_file_size",
				message: "All files exceed the maximum size."
			});
			return;
		}
		const currentCount = files.length;
		const capacity = typeof maxFiles === "number" ? Math.max(0, maxFiles - currentCount) : void 0;
		const capped = typeof capacity === "number" ? sized.slice(0, capacity) : sized;
		if (typeof capacity === "number" && sized.length > capacity) onError?.({
			code: "max_files",
			message: "Too many files. Some were not added."
		});
		if (capped.length > 0) controller?.attachments.add(capped);
	}, [
		matchesAccept,
		maxFileSize,
		maxFiles,
		onError,
		files.length,
		controller
	]);
	const clearAttachments = (0, import_react.useCallback)(() => usingProvider ? controller?.attachments.clear() : setItems((prev) => {
		for (const file of prev) if (file.url) URL.revokeObjectURL(file.url);
		return [];
	}), [usingProvider, controller]);
	const clearReferencedSources = (0, import_react.useCallback)(() => setReferencedSources([]), []);
	const add = usingProvider ? addWithProviderValidation : addLocal;
	const remove = usingProvider ? controller.attachments.remove : removeLocal;
	const openFileDialog = usingProvider ? controller.attachments.openFileDialog : openFileDialogLocal;
	const clear = (0, import_react.useCallback)(() => {
		clearAttachments();
		clearReferencedSources();
	}, [clearAttachments, clearReferencedSources]);
	(0, import_react.useEffect)(() => {
		if (!usingProvider) return;
		controller.__registerFileInput(inputRef, () => inputRef.current?.click());
	}, [usingProvider, controller]);
	(0, import_react.useEffect)(() => {
		if (syncHiddenInput && inputRef.current && files.length === 0) inputRef.current.value = "";
	}, [files, syncHiddenInput]);
	(0, import_react.useEffect)(() => {
		const form = formRef.current;
		if (!form) return;
		if (globalDrop) return;
		const onDragOver = (e) => {
			if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
		};
		const onDrop = (e) => {
			if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
			if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) add(e.dataTransfer.files);
		};
		form.addEventListener("dragover", onDragOver);
		form.addEventListener("drop", onDrop);
		return () => {
			form.removeEventListener("dragover", onDragOver);
			form.removeEventListener("drop", onDrop);
		};
	}, [add, globalDrop]);
	(0, import_react.useEffect)(() => {
		if (!globalDrop) return;
		const onDragOver = (e) => {
			if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
		};
		const onDrop = (e) => {
			if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
			if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) add(e.dataTransfer.files);
		};
		document.addEventListener("dragover", onDragOver);
		document.addEventListener("drop", onDrop);
		return () => {
			document.removeEventListener("dragover", onDragOver);
			document.removeEventListener("drop", onDrop);
		};
	}, [add, globalDrop]);
	(0, import_react.useEffect)(() => () => {
		if (!usingProvider) {
			for (const f of filesRef.current) if (f.url) URL.revokeObjectURL(f.url);
		}
	}, [usingProvider]);
	const handleChange = (0, import_react.useCallback)((event) => {
		if (event.currentTarget.files) add(event.currentTarget.files);
		event.currentTarget.value = "";
	}, [add]);
	const attachmentsCtx = (0, import_react.useMemo)(() => ({
		add,
		clear: clearAttachments,
		fileInputRef: inputRef,
		files: files.map((item) => ({
			...item,
			id: item.id
		})),
		openFileDialog,
		remove
	}), [
		files,
		add,
		remove,
		clearAttachments,
		openFileDialog
	]);
	const refsCtx = (0, import_react.useMemo)(() => ({
		add: (incoming) => {
			const array = Array.isArray(incoming) ? incoming : [incoming];
			setReferencedSources((prev) => [...prev, ...array.map((s) => ({
				...s,
				id: nanoid()
			}))]);
		},
		clear: clearReferencedSources,
		remove: (id) => {
			setReferencedSources((prev) => prev.filter((s) => s.id !== id));
		},
		sources: referencedSources
	}), [referencedSources, clearReferencedSources]);
	const handleSubmit = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		const text = usingProvider ? controller.textInput.value : (() => {
			return new FormData(form).get("message") || "";
		})();
		if (!usingProvider) form.reset();
		try {
			const result = onSubmit({
				files: await Promise.all(files.map(async ({ id: _id, ...item }) => {
					if (item.url?.startsWith("blob:")) {
						const dataUrl = await convertBlobUrlToDataUrl(item.url);
						return {
							...item,
							url: dataUrl ?? item.url
						};
					}
					return item;
				})),
				text
			}, event);
			if (result instanceof Promise) try {
				await result;
				clear();
				if (usingProvider) controller.textInput.clear();
			} catch {}
			else {
				clear();
				if (usingProvider) controller.textInput.clear();
			}
		} catch {}
	}, [
		usingProvider,
		controller,
		files,
		onSubmit,
		clear
	]);
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		accept,
		"aria-label": "Upload files",
		className: "hidden",
		multiple,
		onChange: handleChange,
		ref: inputRef,
		title: "Upload files",
		type: "file"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
		className: cn("w-full", className),
		onSubmit: handleSubmit,
		ref: formRef,
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroup, {
			className: "overflow-hidden",
			children
		})
	})] });
	const withReferencedSources = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalReferencedSourcesContext.Provider, {
		value: refsCtx,
		children: inner
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalAttachmentsContext.Provider, {
		value: attachmentsCtx,
		children: withReferencedSources
	});
};
var PromptInputTextarea = ({ onChange, onKeyDown, className, placeholder = "What would you like to know?", ...props }) => {
	const controller = useOptionalPromptInputController();
	const attachments = usePromptInputAttachments();
	const [isComposing, setIsComposing] = (0, import_react.useState)(false);
	const handleKeyDown = (0, import_react.useCallback)((e) => {
		onKeyDown?.(e);
		if (e.defaultPrevented) return;
		if (e.key === "Enter") {
			if (isComposing || e.nativeEvent.isComposing) return;
			if (e.shiftKey) return;
			e.preventDefault();
			const { form } = e.currentTarget;
			if ((form?.querySelector("button[type=\"submit\"]"))?.disabled) return;
			form?.requestSubmit();
		}
		if (e.key === "Backspace" && e.currentTarget.value === "" && attachments.files.length > 0) {
			e.preventDefault();
			const lastAttachment = attachments.files.at(-1);
			if (lastAttachment) attachments.remove(lastAttachment.id);
		}
	}, [
		onKeyDown,
		isComposing,
		attachments
	]);
	const handlePaste = (0, import_react.useCallback)((event) => {
		const items = event.clipboardData?.items;
		if (!items) return;
		const files = [];
		for (const item of items) if (item.kind === "file") {
			const file = item.getAsFile();
			if (file) files.push(file);
		}
		if (files.length > 0) {
			event.preventDefault();
			attachments.add(files);
		}
	}, [attachments]);
	const handleCompositionEnd = (0, import_react.useCallback)(() => setIsComposing(false), []);
	const handleCompositionStart = (0, import_react.useCallback)(() => setIsComposing(true), []);
	const controlledProps = controller ? {
		onChange: (e) => {
			controller.textInput.setInput(e.currentTarget.value);
			onChange?.(e);
		},
		value: controller.textInput.value
	} : { onChange };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupTextarea, {
		className: cn("field-sizing-content max-h-48 min-h-16", className),
		name: "message",
		onCompositionEnd: handleCompositionEnd,
		onCompositionStart: handleCompositionStart,
		onKeyDown: handleKeyDown,
		onPaste: handlePaste,
		placeholder,
		...props,
		...controlledProps
	});
};
var PromptInputFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupAddon, {
	align: "block-end",
	className: cn("justify-between gap-1", className),
	...props
});
var PromptInputSubmit = ({ className, variant = "default", size = "icon-sm", status, onStop, onClick, children, ...props }) => {
	const isGenerating = status === "submitted" || status === "streaming";
	let Icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerDownLeft, { className: "size-4" });
	if (status === "submitted") Icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {});
	else if (status === "streaming") Icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" });
	else if (status === "error") Icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" });
	const handleClick = (0, import_react.useCallback)((e) => {
		if (isGenerating && onStop) {
			e.preventDefault();
			onStop();
			return;
		}
		onClick?.(e);
	}, [
		isGenerating,
		onStop,
		onClick
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupButton, {
		"aria-label": isGenerating ? "Stop" : "Submit",
		className: cn(className),
		onClick: handleClick,
		size,
		type: isGenerating && onStop ? "button" : "submit",
		variant,
		...props,
		children: children ?? Icon
	});
};
var motionComponentCache = /* @__PURE__ */ new Map();
var getMotionComponent = (element) => {
	let component = motionComponentCache.get(element);
	if (!component) {
		component = motion.create(element);
		motionComponentCache.set(element, component);
	}
	return component;
};
var ShimmerComponent = ({ children, as: Component = "p", className, duration = 2, spread = 2 }) => {
	const MotionComponent = getMotionComponent(Component);
	const dynamicSpread = (0, import_react.useMemo)(() => (children?.length ?? 0) * spread, [children, spread]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionComponent, {
		animate: { backgroundPosition: "0% center" },
		className: cn("relative inline-block bg-[length:250%_100%,auto] bg-clip-text text-transparent", "[--bg:linear-gradient(90deg,#0000_calc(50%-var(--spread)),var(--color-background),#0000_calc(50%+var(--spread)))] [background-repeat:no-repeat,padding-box]", className),
		initial: { backgroundPosition: "100% center" },
		style: {
			"--spread": `${dynamicSpread}px`,
			backgroundImage: "var(--bg), linear-gradient(var(--color-muted-foreground), var(--color-muted-foreground))"
		},
		transition: {
			duration,
			ease: "linear",
			repeat: Number.POSITIVE_INFINITY
		},
		children
	});
};
var Shimmer = (0, import_react.memo)(ShimmerComponent);
var Collapsible = Root;
var CollapsibleTrigger = CollapsibleTrigger$1;
var CollapsibleContent = CollapsibleContent$1;
var isItalic = (fontStyle) => fontStyle && fontStyle & 1;
var isBold = (fontStyle) => fontStyle && fontStyle & 2;
var isUnderline = (fontStyle) => fontStyle && fontStyle & 4;
var addKeysToTokens = (lines) => lines.map((line, lineIdx) => ({
	key: `line-${lineIdx}`,
	tokens: line.map((token, tokenIdx) => ({
		key: `line-${lineIdx}-${tokenIdx}`,
		token
	}))
}));
var TokenSpan = ({ token }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	className: "dark:!bg-[var(--shiki-dark-bg)] dark:!text-[var(--shiki-dark)]",
	style: {
		backgroundColor: token.bgColor,
		color: token.color,
		fontStyle: isItalic(token.fontStyle) ? "italic" : void 0,
		fontWeight: isBold(token.fontStyle) ? "bold" : void 0,
		textDecoration: isUnderline(token.fontStyle) ? "underline" : void 0,
		...token.htmlStyle
	},
	children: token.content
});
var LINE_NUMBER_CLASSES = cn("block", "before:content-[counter(line)]", "before:inline-block", "before:[counter-increment:line]", "before:w-8", "before:mr-4", "before:text-right", "before:text-muted-foreground/50", "before:font-mono", "before:select-none");
var LineSpan = ({ keyedLine, showLineNumbers }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	className: showLineNumbers ? LINE_NUMBER_CLASSES : "block",
	children: keyedLine.tokens.length === 0 ? "\n" : keyedLine.tokens.map(({ token, key }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TokenSpan, { token }, key))
});
var CodeBlockContext = (0, import_react.createContext)({ code: "" });
var highlighterCache = /* @__PURE__ */ new Map();
var tokensCache = /* @__PURE__ */ new Map();
var subscribers = /* @__PURE__ */ new Map();
var getTokensCacheKey = (code, language) => {
	const start = code.slice(0, 100);
	const end = code.length > 100 ? code.slice(-100) : "";
	return `${language}:${code.length}:${start}:${end}`;
};
var getHighlighter = (language) => {
	const cached = highlighterCache.get(language);
	if (cached) return cached;
	const highlighterPromise = createHighlighter({
		langs: [language],
		themes: ["github-light", "github-dark"]
	});
	highlighterCache.set(language, highlighterPromise);
	return highlighterPromise;
};
var createRawTokens = (code) => ({
	bg: "transparent",
	fg: "inherit",
	tokens: code.split("\n").map((line) => line === "" ? [] : [{
		color: "inherit",
		content: line
	}])
});
var highlightCode = (code, language, callback) => {
	const tokensCacheKey = getTokensCacheKey(code, language);
	const cached = tokensCache.get(tokensCacheKey);
	if (cached) return cached;
	if (callback) {
		if (!subscribers.has(tokensCacheKey)) subscribers.set(tokensCacheKey, /* @__PURE__ */ new Set());
		subscribers.get(tokensCacheKey)?.add(callback);
	}
	getHighlighter(language).then((highlighter) => {
		const langToUse = highlighter.getLoadedLanguages().includes(language) ? language : "text";
		const result = highlighter.codeToTokens(code, {
			lang: langToUse,
			themes: {
				dark: "github-dark",
				light: "github-light"
			}
		});
		const tokenized = {
			bg: result.bg ?? "transparent",
			fg: result.fg ?? "inherit",
			tokens: result.tokens
		};
		tokensCache.set(tokensCacheKey, tokenized);
		const subs = subscribers.get(tokensCacheKey);
		if (subs) {
			for (const sub of subs) sub(tokenized);
			subscribers.delete(tokensCacheKey);
		}
	}).catch((error) => {
		console.error("Failed to highlight code:", error);
		subscribers.delete(tokensCacheKey);
	});
	return null;
};
var CodeBlockBody = (0, import_react.memo)(({ tokenized, showLineNumbers, className }) => {
	const preStyle = (0, import_react.useMemo)(() => ({
		backgroundColor: tokenized.bg,
		color: tokenized.fg
	}), [tokenized.bg, tokenized.fg]);
	const keyedLines = (0, import_react.useMemo)(() => addKeysToTokens(tokenized.tokens), [tokenized.tokens]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		className: cn("dark:!bg-[var(--shiki-dark-bg)] dark:!text-[var(--shiki-dark)] m-0 p-4 text-sm", className),
		style: preStyle,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: cn("font-mono text-sm", showLineNumbers && "[counter-increment:line_0] [counter-reset:line]"),
			children: keyedLines.map((keyedLine) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineSpan, {
				keyedLine,
				showLineNumbers
			}, keyedLine.key))
		})
	});
}, (prevProps, nextProps) => prevProps.tokenized === nextProps.tokenized && prevProps.showLineNumbers === nextProps.showLineNumbers && prevProps.className === nextProps.className);
CodeBlockBody.displayName = "CodeBlockBody";
var CodeBlockContainer = ({ className, language, style, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("group relative w-full overflow-hidden rounded-md border bg-background text-foreground", className),
	"data-language": language,
	style: {
		containIntrinsicSize: "auto 200px",
		contentVisibility: "auto",
		...style
	},
	...props
});
var CodeBlockContent = ({ code, language, showLineNumbers = false }) => {
	const rawTokens = (0, import_react.useMemo)(() => createRawTokens(code), [code]);
	const syncTokens = (0, import_react.useMemo)(() => highlightCode(code, language) ?? rawTokens, [
		code,
		language,
		rawTokens
	]);
	const [asyncTokens, setAsyncTokens] = (0, import_react.useState)(null);
	const asyncKeyRef = (0, import_react.useRef)({
		code,
		language
	});
	if (asyncKeyRef.current.code !== code || asyncKeyRef.current.language !== language) {
		asyncKeyRef.current = {
			code,
			language
		};
		setAsyncTokens(null);
	}
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		highlightCode(code, language, (result) => {
			if (!cancelled) setAsyncTokens(result);
		});
		return () => {
			cancelled = true;
		};
	}, [code, language]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative overflow-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlockBody, {
			showLineNumbers,
			tokenized: asyncTokens ?? syncTokens
		})
	});
};
var CodeBlock = ({ code, language, showLineNumbers = false, className, children, ...props }) => {
	const contextValue = (0, import_react.useMemo)(() => ({ code }), [code]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlockContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CodeBlockContainer, {
			className,
			language,
			...props,
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlockContent, {
				code,
				language,
				showLineNumbers
			})]
		})
	});
};
var Tool = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapsible, {
	className: cn("group not-prose mb-4 w-full rounded-md border", className),
	...props
});
var statusLabels = {
	"approval-requested": "Awaiting Approval",
	"approval-responded": "Responded",
	"input-available": "Running",
	"input-streaming": "Pending",
	"output-available": "Completed",
	"output-denied": "Denied",
	"output-error": "Error"
};
var statusIcons = {
	"approval-requested": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-yellow-600" }),
	"approval-responded": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "size-4 text-blue-600" }),
	"input-available": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 animate-pulse" }),
	"input-streaming": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4" }),
	"output-available": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "size-4 text-green-600" }),
	"output-denied": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 text-orange-600" }),
	"output-error": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 text-red-600" })
};
var getStatusBadge = (status) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
	className: "gap-1.5 rounded-full text-xs",
	variant: "secondary",
	children: [statusIcons[status], statusLabels[status]]
});
var ToolHeader = ({ className, title, type, state, toolName, ...props }) => {
	const derivedName = type === "dynamic-tool" ? toolName : type.split("-").slice(1).join("-");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsibleTrigger, {
		className: cn("flex w-full items-center justify-between gap-4 p-3", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-4 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-sm",
					children: title ?? derivedName
				}),
				getStatusBadge(state)
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" })]
	});
};
var ToolContent = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleContent, {
	className: cn("data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 space-y-4 p-4 text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in", className),
	...props
});
var ToolInput = ({ className, input, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: cn("space-y-2 overflow-hidden", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
		className: "font-medium text-muted-foreground text-xs uppercase tracking-wide",
		children: "Parameters"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-md bg-muted/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
			code: JSON.stringify(input, null, 2),
			language: "json"
		})
	})]
});
var ToolOutput = ({ className, output, errorText, ...props }) => {
	if (!(output || errorText)) return null;
	let Output = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: output });
	if (typeof output === "object" && !(0, import_react.isValidElement)(output)) Output = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
		code: JSON.stringify(output, null, 2),
		language: "json"
	});
	else if (typeof output === "string") Output = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
		code: output,
		language: "json"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-2", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
			className: "font-medium text-muted-foreground text-xs uppercase tracking-wide",
			children: errorText ? "Error" : "Result"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("overflow-x-auto rounded-md text-xs [&_table]:w-full", errorText ? "bg-destructive/10 text-destructive" : "bg-muted/50 text-foreground"),
			children: [errorText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: errorText }), Output]
		})]
	});
};
function ImageResults({ subject, images }) {
	if (!images.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 rounded-2xl border bg-card p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-3.5 w-3.5" }), subject ? `${subject} · ${images.length} photo${images.length === 1 ? "" : "s"}` : "Media library"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
			children: images.map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "overflow-hidden rounded-xl border bg-background",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
					path: img.path,
					alt: img.caption || `${img.resortName} photo`,
					fallbackSeed: img.resortName,
					className: "h-36 w-full"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "space-y-1 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "line-clamp-2 text-sm font-medium leading-snug",
						children: img.caption || img.category || "Resort photo"
					}), img.resortSlug && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/resorts/$slug",
						params: { slug: img.resortSlug },
						className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline",
						children: [
							img.resortName,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" })
						]
					})]
				})]
			}, `${img.resortSlug}-${img.path}`))
		})]
	});
}
var SUGGESTIONS = [
	{
		icon: Images,
		text: "Show me the dining room images of Sterling Corbett"
	},
	{
		icon: Utensils,
		text: "Which resorts have a multi-cuisine restaurant open for breakfast?"
	},
	{
		icon: BookOpen,
		text: "Summarise the room categories and occupancy at Sterling Munnar"
	},
	{
		icon: Search,
		text: "Best months to visit our Himalayan resorts, with what guests should pack"
	}
];
function ThreadRail({ threads, activeId, onNew, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "hidden w-[264px] shrink-0 flex-col border-r bg-muted/30 lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "w-full justify-start",
					onClick: onNew,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "mr-2 h-4 w-4" }), " New conversation"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 pb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground",
				children: "Recent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-1 overflow-y-auto px-2 pb-4",
				children: [threads.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 py-2 text-sm text-muted-foreground",
					children: "No conversations yet."
				}), threads.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("group flex items-center gap-1 rounded-lg pr-1 transition-colors", t.id === activeId ? "bg-card shadow-sm" : "hover:bg-card/70"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/assistant/$threadId",
						params: { threadId: t.id },
						className: "min-w-0 flex-1 px-3 py-2.5 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate text-sm font-medium",
							children: t.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-muted-foreground",
							children: new Date(t.updatedAt).toLocaleDateString("en-IN", {
								day: "2-digit",
								month: "short"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Delete conversation",
						onClick: () => onDelete(t.id),
						className: "rounded-md p-1.5 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
					})]
				}, t.id))]
			})
		]
	});
}
function ChatWindow({ threadId, initialMessages, onPersist, onQuit }) {
	const transport = (0, import_react.useMemo)(() => new DefaultChatTransport({ api: "/api/chat" }), []);
	useNavigate();
	const { messages, sendMessage, status, stop } = useChat({
		id: threadId,
		messages: initialMessages,
		transport,
		onError: (error) => toast.error(error.message || "The assistant could not answer just now. Please retry.")
	});
	const [input, setInput] = (0, import_react.useState)("");
	const textareaRef = (0, import_react.useRef)(null);
	const busy = status === "submitted" || status === "streaming";
	const focusInput = (0, import_react.useCallback)(() => textareaRef.current?.focus(), []);
	(0, import_react.useEffect)(() => {
		focusInput();
	}, [threadId, focusInput]);
	(0, import_react.useEffect)(() => {
		if (status === "ready") focusInput();
	}, [status, focusInput]);
	(0, import_react.useEffect)(() => {
		if (messages.length) onPersist(messages);
	}, [
		messages,
		status,
		onPersist
	]);
	const send = (0, import_react.useCallback)((text) => {
		const value = text.trim();
		if (!value || busy) return;
		setInput("");
		sendMessage({ text: value });
		focusInput();
	}, [
		busy,
		sendMessage,
		focusInput
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-w-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-4 top-4 z-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: onQuit,
					className: "h-8 w-8 rounded-full border bg-background/80 shadow-sm backdrop-blur-sm hover:bg-muted",
					"aria-label": "Quit chat",
					title: "Quit chat",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground" })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Conversation, {
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ConversationContent, {
					className: "mx-auto w-full max-w-3xl gap-6 px-4 py-8",
					children: [messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: concierge_mark_default,
								alt: "Sterling Concierge",
								width: 512,
								height: 512,
								className: "mx-auto h-20 w-20"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 font-display text-3xl font-semibold",
								children: ["Ask the ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "brand-text-gradient",
									children: "knowledge base"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-2 max-w-lg text-muted-foreground",
								children: "Rooms, dining, banquets, activities, connectivity, seasonality, policies and photographs — for every Sterling resort, answered in seconds."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid gap-3 text-left sm:grid-cols-2",
								children: SUGGESTIONS.map(({ icon: Icon, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => send(text),
									className: "flex items-start gap-3 rounded-xl border bg-card p-4 text-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text })]
								}, text))
							})
						]
					}) : messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
						from: message.role,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageContent, { children: message.parts.map((part, i) => {
							if (part.type === "text") return message.role === "assistant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageResponse, { children: part.text }, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-wrap",
								children: part.text
							}, i);
							if (part.type === "tool-findImages") {
								const output = part.state === "output-available" ? part.output : void 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
									defaultOpen: false,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolHeader, {
										type: "tool-Media library search",
										state: part.state
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToolContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolInput, { input: part.input }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolOutput, {
										output: `${output?.images?.length ?? 0} photo(s) matched`,
										errorText: part.state === "output-error" ? part.errorText : void 0
									})] })]
								}), output?.images?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageResults, {
									subject: output.subject ?? "",
									images: output.images
								}) : null] }, i);
							}
							if (part.type === "tool-searchKnowledge") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
								defaultOpen: false,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolHeader, {
									type: "tool-Knowledge base lookup",
									state: part.state
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToolContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolInput, { input: part.input }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolOutput, {
									output: part.state === "output-available" ? `${part.output.matches?.length ?? 0} resort record(s) reviewed` : void 0,
									errorText: part.state === "output-error" ? part.errorText : void 0
								})] })]
							}, i);
							return null;
						}) })
					}, message.id)), status === "submitted" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
						from: "assistant",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shimmer, { children: "Searching the knowledge base…" }) })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConversationScrollButton, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t bg-card/60 px-4 py-4 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto w-full max-w-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PromptInput, {
						onSubmit: (message, event) => {
							event.preventDefault();
							send(message.text || input);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptInputTextarea, {
							ref: textareaRef,
							value: input,
							onChange: (e) => setInput(e.target.value),
							placeholder: "Ask anything — “show me the dining room photos of Sterling Corbett”"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptInputFooter, {
							className: "justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptInputSubmit, {
								status,
								disabled: !input.trim() && !busy,
								onStop: stop
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-center text-[11px] text-muted-foreground",
						children: "Answers come from approved Sterling knowledge-base records. Verify tariffs before quoting."
					})]
				})
			})
		]
	});
}
function useThreadStore(activeId) {
	const navigate = useNavigate();
	const [threads, setThreads] = (0, import_react.useState)(() => loadThreads());
	return {
		threads,
		persist: (0, import_react.useCallback)((messages) => {
			setThreads((prev) => {
				const existing = prev.find((t) => t.id === activeId);
				const thread = {
					id: activeId,
					title: titleFor(messages, existing?.title ?? "New conversation"),
					updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
					messages
				};
				return upsertThread(thread);
			});
		}, [activeId]),
		startNew: (0, import_react.useCallback)(() => {
			const thread = emptyThread(newThreadId());
			setThreads(upsertThread(thread));
			navigate({
				to: "/assistant/$threadId",
				params: { threadId: thread.id }
			});
		}, [navigate]),
		remove: (0, import_react.useCallback)((id) => {
			const next = deleteThread(id);
			setThreads(next);
			if (id === activeId) {
				const first = next[0];
				if (first) navigate({
					to: "/assistant/$threadId",
					params: { threadId: first.id }
				});
				else navigate({ to: "/assistant" });
			}
		}, [activeId, navigate])
	};
}
function AssistantThreadPage() {
	const { threadId } = Route$4.useParams();
	const { threads, persist, startNew, remove } = useThreadStore(threadId);
	const initialMessages = (0, import_react.useMemo)(() => getThread(threadId)?.messages ?? [], [threadId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[calc(100vh-0px)] min-h-0 lg:h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreadRail, {
			threads,
			activeId: threadId,
			onNew: startNew,
			onDelete: remove
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatWindow, {
			threadId,
			initialMessages,
			onPersist: persist,
			onQuit: startNew
		}, threadId)]
	});
}
//#endregion
export { AssistantThreadPage as component };
