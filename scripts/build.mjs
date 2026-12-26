import { spawnSync } from "node:child_process";
const env = process.env;
const connectionUrl = [env.DATABASE_URL, env.POSTGRES_URL, env.PRISMA_DATABASE_URL].find((v) => typeof v === "string" && v.trim().length > 0)?.trim();
function run(command, args, nextEnv = env, fatal = true) {
  const result = spawnSync(command, args, { stdio: "inherit", env: nextEnv, shell: process.platform === "win32" });
  if (result.error) { console.error(result.error); if (fatal) process.exit(1); return; }
  if (result.status !== 0) { if (fatal) process.exit(result.status ?? 1); console.log("Schema sync failed, continuing build with existing database schema."); }
}
if (connectionUrl && (env.VERCEL_ENV === "production" || env.VERCEL_ENV == null)) {
  console.log("Syncing PostgreSQL schema before build...");
  run("npx", ["drizzle-kit", "push"], { ...env, DATABASE_URL: connectionUrl }, false);
} else if (!connectionUrl) console.log("No database connection configured; skipping schema sync.");
else console.log("Preview deployment detected; skipping production database schema sync.");
console.log("Building Next.js application...");
run("npx", ["next", "build"]);
