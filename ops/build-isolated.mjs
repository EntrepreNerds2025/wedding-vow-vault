// Create one self-contained index.ts per Supabase Dashboard deployment.
// Only pinned SDK imports survive. Never substitute secrets into the generated code.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

const source = (file) => readFileSync(new URL(file, import.meta.url), "utf8").replaceAll("\r\n", "\n");
const shared = (file) => source("../supabase/functions/_shared/" + file + ".ts");
const between = (value, start, end) => {
  const from = value.indexOf(start);
  const to = end ? value.indexOf(end, from + 1) : value.length;
  if (from < 0 || to <= from) throw Error("Unexpected source layout " + start);
  return value.slice(from, to);
};

export function build() {
  const core = shared("intake");
  const mail = between(shared("independent-mail"), "type Env =")
    .replace("subject: (internal ?", 'subject: (testing ? "[TEST ONLY] " : "") + (internal ?');
  const delivery = between(core, "const db =", "export async function retry(");
  const handler = between(core, "export function intake(");
  const parser = source("../supabase/functions/submit-contact-inquiry/index.ts")
    .replace(/^import .*$/gm, "").replace("Deno.serve(intake(", 'serve("intake", intake(');
  const common = [
    between(core, "import { createClient", "import { syncToNerdSync"),
    between(core, "export interface Inquiry", "const env ="),
    source("./isolated-entry.ts"),
    mail,
    between(delivery, "const db =", '      if (j.job === "crm")'),
    "      await deliver(j);",
    between(delivery, "    } catch (err)"),
  ].join("\n");
  const result = {
    "submit-contact-inquiry": common + "\n" + handler + "\n" + parser,
    "inquiry-retry": common + '\nserve("retry");\n',
  };
  for (const code of Object.values(result)) {
    if (!code.includes("[TEST ONLY]") || /syncToNerdSync|sendTemplateEmail|import\s*\(/.test(code) ||
        code.split("Deno.serve(").length !== 2 || code.split('\nserve("').length !== 2 ||
        code.split("\n").filter(line => line.startsWith("import ")).some(line => !line.includes("npm:@supabase/supabase-js@"))) {
      throw Error("Unexpected isolated function dependencies or entry point");
    }
  }
  return result;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  if (!process.argv[2]) throw Error("Provide an empty output directory outside the active Supabase project");
  for (const [name, code] of Object.entries(build())) {
    const dir = resolve(process.argv[2], name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, "index.ts"), code, { flag: "wx" });
    console.log(name, code.length, createHash("sha256").update(code).digest("hex"));
  }
}
