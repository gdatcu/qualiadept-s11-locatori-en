// Zero Fragile Selectors & Clean Code Policy (S11)
// Usage: node scripts/check-hygiene.mjs [files or folders...]
// By default checks tests/, without the folders with intentional mistakes.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const Q = `['"\`]`;
const RULES = [
  { regex: new RegExp(`\\.locator\\(\\s*${Q}\\/\\/`), message: 'XPath in locator' },
  { regex: /xpath=/, message: 'explicit XPath' },
  { regex: /\bcss=/, message: 'explicit CSS' },
  { regex: new RegExp(`\\.locator\\(\\s*${Q}[.#]`), message: 'CSS class or ID' },
  {
    regex: new RegExp(`\\.locator\\(\\s*${Q}(?:div|ul|li|span|button|input)\\b`),
    message: 'HTML tag in locator',
  },
  { regex: /\.nth\(/, message: 'index nth()' },
  { regex: /\bpage\.pause\s*\(|\.pause\s*\(\s*\)/, message: 'debug pause' },
  { regex: /\bwaitForTimeout\s*\(/, message: 'hard wait' },
  { regex: /\bforce\s*:\s*true\b/, message: 'forced action' },
  {
    regex: new RegExp(`\\.goto\\(\\s*${Q}https?:\\/\\/`),
    message: 'absolute URL in goto()',
  },
  { regex: /expect\(\s*await\b/, message: 'assertion without retry' },
];
const IGNORED_BY_DEFAULT = ['locator-lab', 'tema'];

const collect = (filePath, explicit) => {
  if (statSync(filePath).isFile()) {
    return /\.(spec|test)\.ts$/.test(filePath) || explicit ? [filePath] : [];
  }
  return readdirSync(filePath)
    .filter((name) => explicit || !IGNORED_BY_DEFAULT.includes(name))
    .flatMap((name) => collect(join(filePath, name), false));
};

const args = process.argv.slice(2);
const files = (args.length ? args : ['tests'])
  .flatMap((filePath) => collect(filePath, args.length > 0));

let problems = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    for (const { regex, message } of RULES) {
      if (regex.test(line)) {
        problems++;
        console.log(`❌ ${file}:${i + 1}  ${message}  →  ${line.trim()}`);
      }
    }
  });
}
console.log(problems
  ? `\n${problems} problem(s) found.`
  : `✅ ${files.length} files checked, no problems.`);
process.exit(problems ? 1 : 0);
