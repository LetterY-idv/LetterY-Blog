import { spawn } from "node:child_process";
import {
	cp,
	mkdtemp,
	readFile,
	readdir,
	rm,
	stat,
	writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const repository = process.env.PRIVATE_CONTENT_REPOSITORY?.trim();
const ref = process.env.PRIVATE_CONTENT_REF?.trim() || "master";
const contentPath = process.env.PRIVATE_CONTENT_PATH?.trim() || "posts";
const galleryPath = process.env.PRIVATE_GALLERY_PATH?.trim() || "gallery";
const token = process.env.PRIVATE_CONTENT_TOKEN?.trim();

const postsDestination = resolve("src/content/posts");
const galleryDestination = resolve("public/gallery");
const galleryConfigDestination = resolve(
	"src/config/privateGalleryConfig.generated.ts",
);

function run(
	command: string,
	args: string[],
	env: NodeJS.ProcessEnv = process.env,
): Promise<void> {
	return new Promise((resolvePromise, reject) => {
		const child = spawn(command, args, { stdio: "inherit", env });

		child.once("error", reject);
		child.once("exit", (code) => {
			if (code === 0) {
				resolvePromise();
				return;
			}

			reject(new Error(`${command} exited with code ${code ?? "unknown"}`));
		});
	});
}

async function isDirectory(path: string): Promise<boolean> {
	return (await stat(path).catch(() => undefined))?.isDirectory() ?? false;
}

async function isFile(path: string): Promise<boolean> {
	return (await stat(path).catch(() => undefined))?.isFile() ?? false;
}

if (!repository) {
	console.log(
		"[PRIVATE-CONTENT] PRIVATE_CONTENT_REPOSITORY is not configured; skipping.",
	);
	process.exit(0);
}

const worktree = await mkdtemp(join(tmpdir(), "lettery-private-content-"));
const checkoutDir = join(worktree, "repository");

try {
	const repositoryUrl = /^https?:\/\//.test(repository)
		? repository
		: `https://github.com/${repository}.git`;

	const gitEnv: NodeJS.ProcessEnv = { ...process.env };
	if (token) {
		gitEnv.GIT_CONFIG_COUNT = "1";
		gitEnv.GIT_CONFIG_KEY_0 = "http.https://github.com/.extraheader";
		gitEnv.GIT_CONFIG_VALUE_0 = `AUTHORIZATION: basic ${Buffer.from(
			`x-access-token:${token}`,
		).toString("base64")}`;
	}

	console.log(`[PRIVATE-CONTENT] Fetching ${repository} at ${ref}.`);
	await run(
		"git",
		[
			"clone",
			"--depth",
			"1",
			"--branch",
			ref,
			"--single-branch",
			repositoryUrl,
			checkoutDir,
		],
		gitEnv,
	);

	const postsSource = resolve(checkoutDir, contentPath);
	if (!(await isDirectory(postsSource))) {
		throw new Error(`Private content directory does not exist: ${contentPath}`);
	}

	// Merge private articles without deleting public articles.
	await cp(postsSource, postsDestination, { recursive: true, force: true });
	console.log(
		`[PRIVATE-CONTENT] Merged ${contentPath} into src/content/posts.`,
	);

	const gallerySource = resolve(checkoutDir, galleryPath);
	if (await isDirectory(gallerySource)) {
		const entries = await readdir(gallerySource, { withFileTypes: true });
		for (const entry of entries) {
			if (entry.isDirectory()) {
				await cp(
					resolve(gallerySource, entry.name),
					resolve(galleryDestination, entry.name),
					{ recursive: true, force: true },
				);
			}
		}

		const configSource = resolve(gallerySource, "galleryConfig.json");
		if (await isFile(configSource)) {
			const albums = JSON.parse(await readFile(configSource, "utf8"));
			if (!Array.isArray(albums)) {
				throw new Error(
					"Private gallery config must contain an array of albums.",
				);
			}

			await writeFile(
				galleryConfigDestination,
				`import type { GalleryAlbum } from "@/types/galleryConfig";\n\nexport const privateGalleryAlbums: GalleryAlbum[] = ${JSON.stringify(albums, null, "\t")};\n`,
			);
		}

		console.log(`[PRIVATE-CONTENT] Merged ${galleryPath} into the gallery.`);
	}
} finally {
	await rm(worktree, { recursive: true, force: true });
}
