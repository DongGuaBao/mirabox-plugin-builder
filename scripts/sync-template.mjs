import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmdirSync, unlinkSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const input = process.argv[2];
if (!input) throw new Error("Usage: node scripts/sync-template.mjs <template directory> [--check]");
const source = resolve(input);
const target = fileURLToPath(new URL("../assets/plugin-template/", import.meta.url));
const check = process.argv.includes("--check");
const manifest = JSON.parse(readFileSync(join(source, "package.json"), "utf8"));
const dependency = manifest.dependencies["mirabox-plugin-sdk"];

// 模板可以引用发布包 URL（推荐），也可以本地 vendor 一个 tgz。
const vendorArchive = /^file:(vendor\/mirabox-plugin-sdk-[\w.-]+\.tgz)$/.exec(dependency)?.[1];
const releaseUrl = /^https:\/\/.+\.tgz$/.test(dependency);
if (!vendorArchive && !releaseUrl) {
    throw new Error("Expected an SDK release URL or a versioned tarball in vendor/");
}

function listFiles(directory, relative) {
    return readdirSync(join(directory, relative), { withFileTypes: true }).flatMap(entry => {
        const name = join(relative, entry.name);
        if (entry.isDirectory()) return listFiles(directory, name);
        return [name];
    });
}

const files = [
    ".env.example", ".gitignore", "manifest.json", "package.json",
    ...(existsSync(join(source, "package-lock.json")) ? ["package-lock.json"] : []),
    "tsconfig.json", "tsconfig.ncc.json", "tsconfig.node.json", "tsconfig.web.json", "vite.config.ts",
    ...(existsSync(join(source, "TESTING.md")) ? ["TESTING.md"] : []),
    ...(vendorArchive ? [vendorArchive] : []),
    ...["language", "public", "script", "src"].flatMap(dir => listFiles(source, dir)),
];
if (files.some(file => pathHasLocalEnv(file))) throw new Error("Local .env file inside template source directories");
function pathHasLocalEnv(file) {
    return file.split(/[\\/]/).some(name => name === ".env" || (name.startsWith(".env.") && name !== ".env.example"));
}
const previousPackage = join(target, "package.json");
const previousSdk = existsSync(previousPackage)
    ? JSON.parse(readFileSync(previousPackage, "utf8")).dependencies?.["mirabox-plugin-sdk"]
    : undefined;
const previousVendor = /^file:(vendor\/mirabox-plugin-sdk-[\w.-]+\.tgz)$/.exec(previousSdk ?? "")?.[1];
const staleFiles = new Set();
if (!check && previousVendor && previousVendor !== vendorArchive) {
    staleFiles.add(resolve(target, previousVendor));
    if (!vendorArchive) staleFiles.add(resolve(target, "vendor"));
}
const allowed = new Set(files.map(file => resolve(target, file)));
for (const file of listFiles(target, "")) {
    const absolute = resolve(target, file);
    if (staleFiles.has(absolute)) continue;
    if (staleFiles.has(dirname(absolute)) && !allowed.has(absolute)) continue;
    if (!allowed.has(absolute)) throw new Error("Unexpected template asset: " + file);
}
for (const file of files) {
    const src = join(source, file);
    const dest = join(target, file);
    if (existsSync(dest) && readFileSync(dest).equals(readFileSync(src))) continue;
    if (check) throw new Error("Template differs: " + file);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
}
if (!check) {
    for (const file of staleFiles) {
        if (existsSync(file)) unlinkSync(file);
    }
    const vendor = join(target, "vendor");
    if (existsSync(vendor) && readdirSync(vendor).length === 0) rmdirSync(vendor);
}
console.log(`${files.length} template files ${check ? "verified" : "synchronized"}.`);
