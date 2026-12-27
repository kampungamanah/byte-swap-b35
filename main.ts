import fs from "fs";

const n = fs.readdirSync("/input")[0];
const t = fs.readFileSync("/input/" + n, "utf8");
fs.writeFileSync("/output/" + n.replace(/in$/, "out"), t.replace(/([^\n])([^\n])/gu, "$2$1"));
