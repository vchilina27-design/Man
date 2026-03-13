import { setTimeout as sleep } from "timers/promises";

const C = {
  reset:   "\x1b[0m",
  bold:    "\x1b[1m",
  dim:     "\x1b[2m",
  red:     "\x1b[31m",
  green:   "\x1b[32m",
  yellow:  "\x1b[33m",
  cyan:    "\x1b[36m",
  white:   "\x1b[37m",
  bgRed:   "\x1b[41m",
  bgBlack: "\x1b[40m",
};

const files = [
  "/bin/bash", "/bin/ls", "/bin/cat", "/bin/cp", "/bin/mv",
  "/usr/bin/python3", "/usr/bin/node", "/usr/bin/gcc", "/usr/bin/make",
  "/usr/lib/libc.so.6", "/usr/lib/libm.so.6", "/usr/lib/libssl.so",
  "/etc/passwd", "/etc/shadow", "/etc/hosts", "/etc/fstab", "/etc/ssh/sshd_config",
  "/var/log/syslog", "/var/log/auth.log", "/var/log/kern.log",
  "/home/user/.bashrc", "/home/user/.ssh/id_rsa", "/home/user/Documents",
  "/home/user/Desktop", "/home/user/.config", "/home/user/.local",
  "/boot/grub/grub.cfg", "/boot/vmlinuz", "/boot/initrd.img",
  "/dev/sda1", "/dev/sda2", "/proc/cpuinfo", "/proc/meminfo",
  "/sys/kernel", "/sys/class/net", "/sys/block/sda",
  "/lib/modules/5.15.0-generic", "/lib/firmware",
  "/root/.bashrc", "/root/.ssh", "/root/secrets.txt",
  "/tmp", "/swap.img", "/lost+found",
];

async function typeText(text, delay = 40) {
  for (const ch of text) {
    process.stdout.write(ch);
    await sleep(delay);
  }
}

async function main() {
  console.clear();

  await typeText(`${C.green}user@linux:~$ ${C.reset}sudo rm -rf /*\n`, 60);
  await sleep(800);

  await typeText(`${C.yellow}[sudo] пароль для user: ${C.reset}`, 50);
  await sleep(400);
  await typeText("••••••••\n", 150);
  await sleep(600);

  console.log(`\n${C.red}${C.bold}⚠  ВНИМАНИЕ: Начато удаление корневой файловой системы...${C.reset}\n`);
  await sleep(800);

  let deleted = 0;
  for (const file of files) {
    const bar = "█".repeat(Math.floor((deleted / files.length) * 20)).padEnd(20, "░");
    const pct = Math.floor((deleted / files.length) * 100);
    process.stdout.write(
      `\r${C.red}[${bar}]${C.reset} ${C.bold}${pct}%${C.reset}  ${C.dim}rm -rf ${file}${C.reset}                `
    );
    await sleep(Math.random() * 80 + 30);
    deleted++;
  }

  process.stdout.write("\r" + " ".repeat(80) + "\r");

  console.log(`\n${C.red}${C.bold}`);
  console.log("  ██████╗ ██╗██████╗      ██████╗ ███████╗");
  console.log("  ██╔══██╗██║██╔══██╗    ██╔═══██╗██╔════╝");
  console.log("  ██████╔╝██║██████╔╝    ██║   ██║███████╗");
  console.log("  ██╔══██╗██║██╔═══╝     ██║   ██║╚════██║");
  console.log("  ██║  ██║██║██║         ╚██████╔╝███████║");
  console.log("  ╚═╝  ╚═╝╚═╝╚═╝          ╚═════╝ ╚══════╝");
  console.log(`${C.reset}`);

  await sleep(500);
  console.log(`${C.bgRed}${C.white}${C.bold}  КРИТИЧЕСКАЯ ОШИБКА СИСТЕМЫ. НЕВОЗМОЖНО НАЙТИ /bin/sh  ${C.reset}`);
  await sleep(400);
  console.log(`${C.red}  Удалено файлов: ${files.length}${C.reset}`);
  console.log(`${C.red}  Удалено каталогов: ${Math.floor(files.length * 2.4)}${C.reset}`);
  console.log(`${C.dim}  Освобождено места: 247.3 GB${C.reset}`);
  await sleep(600);
  console.log(`\n${C.yellow}${C.bold}  Kernel panic - not syncing: VFS: Unable to mount root fs on unknown-block(0,0)${C.reset}`);
  await sleep(400);
  console.log(`${C.dim}  CPU: 0 PID: 1 Comm: init Not tainted 5.15.0-generic #1${C.reset}`);
  console.log(`${C.dim}  Hardware name: Generic x86_64${C.reset}`);
  await sleep(300);
  console.log(`\n${C.red}${C.bold}  [ СИСТЕМА УНИЧТОЖЕНА ]${C.reset}\n`);
  await sleep(800);

  console.log(`${C.green}${C.bold}  HA-HA! ЭТО БЫЛА ШУТКА 😄${C.reset}`);
  console.log(`${C.cyan}  Реально ничего не удалено. Твой компьютер в безопасности!${C.reset}\n`);
}

main();
