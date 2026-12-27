import { readdirSync, readFileSync, writeFileSync } from "fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const data = readFileSync(input + "/" + name);

// ASCII letters differ only in bit 5: forcing it on maps A-Z onto a-z,
// so one range check covers both cases; flipping bit 5 swaps the case.
for (let i = 0; i < data.length; i++) {
  const lower = data[i] | 32;
  if (lower >= 97 && lower <= 122) data[i] ^= 32;
}

writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), data);
