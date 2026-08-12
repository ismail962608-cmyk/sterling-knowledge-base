import { n as createServerFn } from "./server-h1qbJlF9.mjs";
import { t as createServerRpc } from "./createServerRpc-CH-poyRH.mjs";
import { t as ROLE_ACCOUNTS } from "./roles-CWnvjo31.mjs";
import { n as objectType, t as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demo-auth.functions-Bi6e03PI.js
/**
* Ensures the fixed demo account for a role exists (confirmed, with profile + role row).
* Credentials are server-side constants — the client only sends the role key.
*/
var ensureRoleAccount_createServerFn_handler = createServerRpc({
	id: "22f66e4147a964fc45d58f2696be71d6740ce43e68e4e29099877078f34582d6",
	name: "ensureRoleAccount",
	filename: "src/lib/demo-auth.functions.ts"
}, (opts) => ensureRoleAccount.__executeServer(opts));
var ensureRoleAccount = createServerFn({ method: "POST" }).inputValidator((data) => objectType({ role: enumType([
	"admin",
	"manager",
	"marketing"
]) }).parse(data)).handler(ensureRoleAccount_createServerFn_handler, async ({ data }) => {
	const account = ROLE_ACCOUNTS.find((a) => a.role === data.role);
	if (!account) throw new Error("Unknown role");
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	try {
		const { data: list } = await supabaseAdmin.auth.admin.listUsers({ perPage: 200 });
		let user = list?.users.find((u) => u.email === account.email) ?? null;
		if (!user) {
			const created = await supabaseAdmin.auth.admin.createUser({
				email: account.email,
				password: account.password,
				email_confirm: true,
				user_metadata: {
					full_name: account.fullName,
					role: account.role
				}
			});
			if (created.error) throw new Error(created.error.message);
			user = created.data.user;
		} else await supabaseAdmin.auth.admin.updateUserById(user.id, {
			password: account.password,
			email_confirm: true
		});
		if (!user) throw new Error("Could not prepare the account");
		const profileRes = await supabaseAdmin.from("profiles").upsert({
			id: user.id,
			full_name: account.fullName,
			email: account.email
		});
		if (profileRes.error) throw new Error(profileRes.error.message);
		const { data: roles } = await supabaseAdmin.from("user_roles").select("role").eq("user_id", user.id);
		if (!(roles ?? []).some((r) => r.role === account.role)) {
			const roleRes = await supabaseAdmin.from("user_roles").insert({
				user_id: user.id,
				role: account.role
			});
			if (roleRes.error) throw new Error(roleRes.error.message);
		}
	} catch (e) {
		if (e?.message?.includes("valid Bearer token") || e?.message?.includes("not found")) {
			console.warn("[Demo Auth] Service role key is missing. Skipping admin auto-provisioning.");
			const { supabase } = await import("./client-C0t4q7Ar.mjs").then((n) => n.t).then((n) => n.t);
			await supabase.auth.signUp({
				email: account.email,
				password: account.password,
				options: { data: {
					full_name: account.fullName,
					role: account.role
				} }
			});
		} else throw e;
	}
	return {
		email: account.email,
		password: account.password
	};
});
//#endregion
export { ensureRoleAccount_createServerFn_handler };
