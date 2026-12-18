import { spawnSync } from "node:child_process";
import { cp } from "node:fs/promises";
import { resolve } from "node:path";

const projectRoot = process.cwd();
const outputDirectory = resolve(process.argv[2] ?? "docs/_build/html");
const python = process.env.SPHINX_PYTHON ?? "python";

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: projectRoot,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("npm", ["run", "docs:api"]);
run(python, ["-m", "sphinx", "-W", "-b", "html", "docs", outputDirectory]);

await cp(resolve(projectRoot, "docs/api"), resolve(outputDirectory, "api"), {
  recursive: true,
  force: true,
});

console.log(`Combined Sphinx and TypeDoc site written to ${outputDirectory}`);
