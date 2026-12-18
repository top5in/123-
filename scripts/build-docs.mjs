import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const projectRoot = process.cwd();
const outputDirectory = resolve(process.argv[2] ?? "docs/_build/html");
const docsDirectory = resolve(projectRoot, "docs");
const python = process.env.SPHINX_PYTHON ?? "python";

if ([projectRoot, docsDirectory, resolve("/")].includes(outputDirectory)) {
  throw new Error(`Refusing to use an unsafe documentation output directory: ${outputDirectory}`);
}

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: projectRoot,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

// TypeDoc's generated index is the public homepage; its API pages are derived from source TSDoc.
// TypeDoc is used only to extract TSDoc data; the helper emits RST, not HTML.
run("npm", ["run", "docs:api"]);

// Sphinx is the only tool that builds the published HTML site.
await rm(outputDirectory, { recursive: true, force: true });
run(python, ["-m", "sphinx", "-W", "-b", "html", "docs", outputDirectory]);

console.log(`Sphinx site built from TSDoc comments and the project guide: ${outputDirectory}`);
