import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const destination = path.join(root, "dist");
const hostingSource = path.join(root, ".openai", "hosting.json");
const hostingDirectory = path.join(destination, ".openai");
const hostingDestination = path.join(hostingDirectory, "hosting.json");

if (!fs.existsSync(path.join(destination, "server", "index.js"))) {
  throw new Error("vinext server entry was not created.");
}

if (!fs.existsSync(hostingSource)) {
  throw new Error(".openai/hosting.json is missing.");
}

fs.mkdirSync(hostingDirectory, { recursive: true });
fs.copyFileSync(hostingSource, hostingDestination);

console.log("Prepared Sites-compatible vinext output in dist/");

