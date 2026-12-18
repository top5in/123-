import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const projectRoot = process.cwd();
const outputDirectory = resolve(process.argv[2] ?? "docs/_build/html");
const sphinxDirectory = resolve(projectRoot, "docs/_build/sphinx-html");
const python = process.env.SPHINX_PYTHON ?? "python";

if (outputDirectory === projectRoot || outputDirectory === resolve("/")) {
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
run("npm", ["run", "docs:api"]);

// Keep the existing Sphinx-written project guide, but publish it separately from the generated API.
run(python, ["-m", "sphinx", "-W", "-b", "html", "docs", sphinxDirectory]);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(resolve(projectRoot, "docs/api"), outputDirectory, {
  recursive: true,
  force: true,
});
await cp(sphinxDirectory, resolve(outputDirectory, "guide"), {
  recursive: true,
  force: true,
});

console.log(`TSDoc-generated API homepage and Sphinx guide written to ${outputDirectory}`);
