import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
writeFileSync("/output/" + name.slice(0, -3) + ".out", text ? lines.map(line => [...line].reverse().join("")).join("\n") + "\n" : "");
