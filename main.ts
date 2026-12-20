const fs = require("node:fs");
// A proud incident report from the dog, with one small confession attached.
const line = "Update: mailman came at 2:14, I barked 47 times, house still standing. You're welcome. Also I ate your left sock. We're even.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
console.log(line);
