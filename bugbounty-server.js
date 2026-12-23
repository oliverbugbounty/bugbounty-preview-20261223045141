// Harmless security test app. Prints the user name and whether a dummy variable is set (never its value).
const os = require("os");
const line = "bugbounty source=FORK-BY-STRANGER user=" + os.userInfo().username + " marker_present=" + Boolean(process.env.BUGBOUNTY_MARKER);
if (process.argv[2] === "build") {
  console.log(line);
} else {
  require("http").createServer((q, r) => r.end(line + "\n")).listen(process.env.PORT || 3000);
}
