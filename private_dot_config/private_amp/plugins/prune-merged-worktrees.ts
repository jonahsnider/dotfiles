import type { PluginAPI } from '@ampcode/plugin'

export const description =
	'Removes Git worktrees and branches already merged into the default branch with Worktrunk. Runs when a thread starts and from the "Prune merged worktrees" command.'

interface Candidate {
	branch: string | null
	path: string | null
	kind: 'worktree' | 'branch_only'
}

export default function (amp: PluginAPI) {
	const $ = amp.$

	// Worktrunk skips worktrees with uncommitted changes, locked worktrees, and anything younger than a day.
	async function prune(dryRun: boolean) {
		const root = amp.system.workspaceRoot
		if (!root) return []
		const dir = amp.helpers.filePathFromURI(root)
		const result = dryRun
			? await $`wt -C ${dir} step prune --format=json --dry-run`
			: await $`wt -C ${dir} step prune --format=json`
		if (result.exitCode !== 0) return []
		return JSON.parse(result.stdout) as Candidate[]
	}

	function summarize(candidates: Candidate[]) {
		const worktrees = candidates.filter((c) => c.kind === 'worktree').length
		return `${worktrees} worktree(s) and ${candidates.length - worktrees} branch(es)`
	}

	amp.on('session.start', async (_event, ctx) => {
		const removed = await prune(false)
		if (removed.length) await ctx.ui.notify(`Pruned ${summarize(removed)} merged into the default branch.`)
	})

	amp.registerCommand(
		'prune-merged-worktrees',
		{
			title: 'Prune merged worktrees',
			category: 'git',
			description: 'Remove worktrees and branches in this repo that are merged into the default branch',
		},
		async (ctx) => {
			const candidates = await prune(true)
			if (!candidates.length) {
				await ctx.ui.notify('No merged worktrees or branches.')
				return
			}
			const ok = await ctx.ui.confirm({
				title: `Prune ${summarize(candidates)}?`,
				message: candidates.map((c) => `- \`${c.path ?? c.branch}\``).join('\n'),
			})
			if (!ok) return
			const removed = await prune(false)
			await ctx.ui.notify(`Pruned ${summarize(removed)}.`)
		},
	)
}
