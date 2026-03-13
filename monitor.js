import fs from "fs";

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

console.log("=== Мониторинг трафика (без root) ===");
console.log("Нажмите Ctrl+C для остановки\n");

let prev = readNetStats();

setInterval(() => {
  const curr = readNetStats();
  const now = new Date().toLocaleTimeString();

  console.log(`[${now}]`);

  for (const iface of Object.keys(curr)) {
    if (!prev[iface]) continue;
    const sent = curr[iface].sent - prev[iface].sent;
    const recv = curr[iface].recv - prev[iface].recv;
    if (sent === 0 && recv === 0) continue;
    console.log(`  ${iface.padEnd(10)} ↑ ${formatBytes(sent).padStart(12)}  |  ↓ ${formatBytes(recv).padStart(12)}`);
  }

  console.log("");
  prev = curr;
}, 1000);
