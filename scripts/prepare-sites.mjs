import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const serverDirectory = fileURLToPath(new URL("../dist/server/", import.meta.url));
const entryPoint = fileURLToPath(new URL("../dist/server/index.js", import.meta.url));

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
