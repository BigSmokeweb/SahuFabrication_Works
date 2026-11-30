import { randomBytes, scryptSync } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createInterface, emitKeypressEvents } from "node:readline";
import { fileURLToPath } from "node:url";

if (!process.stdin.isTTY)
  throw new Error("Run npm run admin:setup in your own interactive terminal.");
const terminal = createInterface({
  input: process.stdin,
  output: process.stdout,
});
const email = await new Promise((resolve) =>
  terminal.question("Admin email: ", resolve),
);
terminal.close();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  throw new Error("Enter a valid admin email.");
emitKeypressEvents(process.stdin);
async function hidden(prompt) {
  process.stdout.write(prompt);
  process.stdin.setRawMode(true);
  process.stdin.resume();
  return new Promise((resolve, reject) => {
    let value = "";
    const listener = (text, key = {}) => {
      if (key.name === "return" || (key.ctrl && key.name === "c")) {
        process.stdin.removeListener("keypress", listener);
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdout.write("\n");
        if (key.ctrl) reject(new Error("Cancelled."));
        else resolve(value);
      } else if (key.name === "backspace") {
        if (value.length) {
          value = value.slice(0, -1);
          process.stdout.write("\b \b");
        }
      } else if (
        text &&
        !key.ctrl &&
        !key.meta &&
        !/[\x00-\x1f\x7f]/.test(text) &&
        value.length < 256
      ) {
        value += text;
        process.stdout.write("*".repeat(text.length));
      }
    };
    process.stdin.on("keypress", listener);
  });
}
const password = await hidden("Admin password (14–256 characters): ");
if (password.length < 14 || password.length > 256)
  throw new Error("Use a password of 14–256 characters.");
const repeat = await hidden("Confirm password: ");
if (password !== repeat)
  throw new Error("Passwords do not match. Nothing was saved.");
const salt = randomBytes(16).toString("hex");
const hash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
const path = fileURLToPath(new URL("../.env.local", import.meta.url));
let contents = await readFile(path, "utf8").catch((error) => {
  if (error.code === "ENOENT") return "";
  throw error;
});
for (const [key, value] of Object.entries({
  ADMIN_EMAIL: email.trim().toLowerCase(),
  ADMIN_PASSWORD_HASH: hash,
  ENQUIRY_RETENTION_DAYS: "180",
})) {
  const pattern = new RegExp(`^${key}=.*$`, "m");
  contents = pattern.test(contents)
    ? contents.replace(pattern, `${key}=${value}`)
    : `${contents.trimEnd()}\n${key}=${value}\n`;
}
await writeFile(path, contents, { mode: 0o600 });
console.log(
  "Admin email and password hash saved to ignored .env.local. Your password was not saved. Configure the matching environment values privately in Vercel to enable production sign-in.",
);
