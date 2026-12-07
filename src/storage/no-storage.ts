/**
 * Media storage adapter for deployments without a file store (no R2 bucket).
 *
 * Cloudflare Workers have no persistent disk, and this site deploys without
 * R2, so there is nowhere to keep uploaded files. This adapter makes that
 * explicit: uploads fail with a clear message instead of writing to a
 * filesystem that disappears, and reads report "not found".
 *
 * Images still work as external URLs: image fields store
 * `{ provider: "external", src: "https://..." }`, which never touches storage.
 * The seed uses external Unsplash URLs for that reason.
 *
 * To enable uploads later, switch `storage` in astro.config.mjs back to
 * `r2({ binding: "MEDIA" })` and add the `r2_buckets` entry to wrangler.jsonc.
 */
import { EmDashStorageError } from "emdash";
import type {
	DownloadResult,
	ListResult,
	SignedUploadUrl,
	Storage,
	UploadResult,
} from "emdash";

const DISABLED_MESSAGE =
	"Media uploads are disabled: this site has no file storage (R2) configured. Use an external image URL instead.";

class NoStorage implements Storage {
	async upload(options: { key: string }): Promise<UploadResult> {
		throw new EmDashStorageError(
			`${DISABLED_MESSAGE} (${options.key})`,
			"UPLOAD_FAILED",
		);
	}

	async download(key: string): Promise<DownloadResult> {
		throw new EmDashStorageError(`File not found: ${key}`, "NOT_FOUND");
	}

	async delete(): Promise<void> {
		// Nothing is ever stored, so there is nothing to delete.
	}

	async exists(): Promise<boolean> {
		return false;
	}

	async list(): Promise<ListResult> {
		return { files: [] };
	}

	async getSignedUploadUrl(): Promise<SignedUploadUrl> {
		throw new EmDashStorageError(DISABLED_MESSAGE, "NOT_SUPPORTED");
	}

	getPublicUrl(key: string): string {
		return `/_emdash/api/media/file/${key}`;
	}
}

export function createStorage(): Storage {
	return new NoStorage();
}
