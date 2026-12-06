import path from "path";

/* Writable data directory. On ZCode Sites the platform provides DATA_DIR=/data;
 * in local development we use ./data inside the project. */
export function getDataDir(): string {
  return process.env.DATA_DIR || path.join(process.cwd(), "data");
}
