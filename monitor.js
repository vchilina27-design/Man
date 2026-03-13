import fs from "fs";

const C = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  dim:    "\x1b[2m",
  cyan:   "\x1b[36m",
  green:  "\x1b[32m",
  yellow: "\x1b[33m",
  red:    "\x1b[31m",
  blue:   "\x1b[34m",
  magenta:"\x1b[35m",
  white:  "\x1b[37m",
};

const banner = `
${C.cyan}${C.bold}
 ███╗   ██╗███████╗████████╗    ███╗   ███╗ ██████╗ ███╗   ██╗
 ████╗  ██║██╔════╝╚══██╔══╝    ████╗ ████║██╔═══██╗████╗  ██║
 ██╔██╗ ██║█████╗     ██║       ██╔████╔██║██║   ██║██╔██╗ ██║
 ██║╚██╗██║██╔══╝     ██║       ██║╚██╔╝██║██║   ██║██║╚██╗██║
 ██║ ╚████║███████╗   ██║       ██║ ╚═╝ ██║╚██████╔╝██║ ╚████║
 ╚═╝  ╚═══╝╚══════╝   ╚═╝       ╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
${C.reset}${C.dim}          Мониторинг сетевого трафика v1.0 • без root${C.reset}
`;

function printBorder(width = 52) {
  return `${C.cyan}╔${"═".repeat(width)}╗${C.reset}`;
}
function printBorderBot(width = 52) {
  return `${C.cyan}╚${"═".repeat(width)}╝${C.reset}`;
}
function printRow(content, width = 52) {
  const stripped = content.replace(/\x1b\[[0-9;]*m/g, "");
  const pad = width - stripped.length;
  return `${C.cyan}║${C.reset}${content}${" ".repeat(Math.max(0, pad))}${C.cyan}║${C.reset}`;
}

function readNetStats() {
  const data = fs.readFileSync("/proc/net/dev", "utf8");
  const lines = data.trim().split("\n").slice(2);
  const stats = {};
  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    const iface = parts[0].replace(":", "");
    stats[iface] = {
      recv: parseInt(parts[1]),
      sent: parseInt(parts[9]),
    };
  }
  return stats;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B/s`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB/s`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB/s`;
}

function speedColor(bytes) {
  if (bytes > 1024 * 1024) return C.red;
  if (bytes > 512 * 1024) return C.yellow;
  if (bytes > 0) return C.green;
  return C.dim;
}

console.clear();
console.log(banner);

let prev = readNetStats();
let tick = 0;
const spinner = ["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"];

setInterval(() => {
  const curr = readNetStats();
  const now = new Date().toLocaleTimeString();

  process.stdout.write("\x1b[H\x1b[J");
  console.log(banner);

  const spin = `${C.magenta}${spinner[tick % spinner.length]}${C.reset}`;
  tick++;

  console.log(printBorder());
  console.log(printRow(`  ${spin} ${C.bold}${C.white}ТРАФИК${C.reset}  ${C.dim}${now}${C.reset}`));
  console.log(`${C.cyan}╠${"═".repeat(52)}╣${C.reset}`);

  let hasOutput = false;
  for (const iface of Object.keys(curr)) {
    if (!prev[iface]) continue;
    const sent = curr[iface].sent - prev[iface].sent;
    const recv = curr[iface].recv - prev[iface].recv;
    if (sent === 0 && recv === 0) continue;
    hasOutput = true;

    const sc = speedColor(sent);
    const rc = speedColor(recv);
    const ifaceStr = `${C.yellow}${C.bold}${iface.padEnd(8)}${C.reset}`;
    const sentStr  = `${sc}↑ ${formatBytes(sent).padStart(11)}${C.reset}`;
    const recvStr  = `${rc}↓ ${formatBytes(recv).padStart(11)}${C.reset}`;
    console.log(printRow(`  ${ifaceStr}  ${sentStr}  │  ${recvStr}`));
  }

  if (!hasOutput) {
    console.log(printRow(`  ${C.dim}  нет активного трафика...${C.reset}`));
  }

  console.log(printBorderBot());
  console.log(`\n ${C.dim}Ctrl+C для выхода${C.reset}`);

  prev = curr;
}, 1000);
