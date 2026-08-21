import { mkdir, readdir, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const buildDirectory = fileURLToPath(new URL("../dist/", import.meta.url));
const clientDirectory = fileURLToPath(new URL("../dist/client/", import.meta.url));
const serverDirectory = fileURLToPath(new URL("../dist/server/", import.meta.url));
const entryPoint = fileURLToPath(new URL("../dist/server/index.js", import.meta.url));

await mkdir(clientDirectory, { recursive: true });

for (const entry of await readdir(buildDirectory, { withFileTypes: true })) {
  if (entry.name === "client" || entry.name === "server") {
    continue;
  }

  await rename(
    fileURLToPath(new URL(`../dist/${entry.name}`, import.meta.url)),
    fileURLToPath(new URL(`../dist/client/${entry.name}`, import.meta.url)),
  );
}

await mkdir(serverDirectory, { recursive: true });
await writeFile(
  entryPoint,
  `export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`,
);
