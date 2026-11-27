import type { PluginAPI } from '@ampcode/plugin';
import { readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

export const description = 'Copies the main DogLog Studio development env file into Amp worktrees on this Mac.';

const main = join(homedir(), 'programming/doglog');
const envFile = 'studio/.env.development.local';

export default function (amp: PluginAPI) {
	const $ = amp.$;
	amp.on('session.start', async (event) => {
		const root = amp.system.workspaceRoot;
		if (!root) return;
		const worktree = amp.helpers.filePathFromURI(root);
		if (!worktree.startsWith(`${main}-`) || dirname(worktree) !== dirname(main)) return;

		const common = await $`git -C ${worktree} rev-parse --path-format=absolute --git-common-dir`;
		if (common.exitCode !== 0 || common.stdout.trim() !== join(main, '.git')) return;

		// Amp names the worktree after its branch and records the creating thread in Git config.
		const name = worktree.slice(main.length + 1);
		const request = await $`git -C ${worktree} config --local --get ${`branch.${name}.amp-request`}`;
		if (request.exitCode !== 0 || `T-${request.stdout.trim()}` !== event.thread.id) return;

		const ignored = await $`git -C ${worktree} check-ignore -q -- ${envFile}`;
		if (ignored.exitCode !== 0) return;

		try {
			await writeFile(join(worktree, envFile), await readFile(join(main, envFile)), { flag: 'wx', mode: 0o600 });
		} catch (error) {
			const code = (error as NodeJS.ErrnoException).code;
			if (code !== 'EEXIST' && code !== 'ENOENT') throw error;
		}
	});
}
