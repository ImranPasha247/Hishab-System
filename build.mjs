// website/build.mjs
import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import JavaScriptObfuscator from "javascript-obfuscator";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const JS_BUNDLE_FILES = [
  "script/site-config.js",
  "script/main.js"
];

const OBFUSCATOR_OPTIONS = {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.45,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.2,
  debugProtection: false,
  disableConsoleOutput: true,
  identifierNamesGenerator: "hexadecimal",
  log: false,
  numbersToExpressions: true,
  renameGlobals: false,
  renameProperties: false,
  selfDefending: false,
  simplify: true,
  splitStrings: true,
  splitStringsChunkLength: 8,
  stringArray: true,
  stringArrayCallsTransform: true,
  stringArrayCallsTransformThreshold: 0.75,
  stringArrayEncoding: ["base64"],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersCount: 2,
  stringArrayWrappersChainedCalls: true,
  stringArrayWrappersType: "function",
  stringArrayThreshold: 0.85,
  transformObjectKeys: false,
  unicodeEscapeSequence: false
};

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  ensureDir(destDir);
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

async function build() {
  // 1. Clean output directory
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(path.join(DIST, "css"));
  ensureDir(path.join(DIST, "script"));

  // 2. Copy static assets (icons & favicon)
  copyDirRecursive(path.join(ROOT, "assets"), path.join(DIST, "assets"));

  // 3. Minify CSS into dist/css/style.min.css
  const rawCss = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8");
  const minCss = await esbuild.transform(rawCss, { loader: "css", minify: true });
  fs.writeFileSync(path.join(DIST, "css/style.min.css"), minCss.code, "utf8");

  // 4. Inject allowed production domains into script/security-guard.js, minify & obfuscate
  const allowedDomains = [
    process.env.VERCEL_PROJECT_PRODUCTION_URL || "",
    process.env.VERCEL_URL || "",
    process.env.VERCEL_BRANCH_URL || "",
    process.env.ALLOWED_DOMAINS || ""
  ]
    .filter(Boolean)
    .join(",");

  const allowLocalhost = process.env.VERCEL === "1" ? "false" : "true";

  let guardSource = fs.readFileSync(path.join(ROOT, "script/security-guard.js"), "utf8");
  if (allowedDomains) {
    guardSource = guardSource.replaceAll("__ALLOWED_DOMAINS__", allowedDomains);
  }
  guardSource = guardSource.replaceAll("__ALLOW_LOCALHOST__", allowLocalhost);

  const minGuard = await esbuild.transform(guardSource, { loader: "js", minify: true });
  const obfGuard = JavaScriptObfuscator.obfuscate(minGuard.code, OBFUSCATOR_OPTIONS).getObfuscatedCode();
  fs.writeFileSync(path.join(DIST, "script/security-guard.min.js"), obfGuard, "utf8");

  // 5. Bundle, minify & obfuscate site-config.js + main.js into script/app.bundle.min.js
  const combinedJs = JS_BUNDLE_FILES
    .map((rel) => fs.readFileSync(path.join(ROOT, rel), "utf8"))
    .join("\n;\n");

  const minAppJs = await esbuild.transform(combinedJs, { loader: "js", minify: true });
  const obfAppJs = JavaScriptObfuscator.obfuscate(minAppJs.code, OBFUSCATOR_OPTIONS).getObfuscatedCode();
  fs.writeFileSync(path.join(DIST, "script/app.bundle.min.js"), obfAppJs, "utf8");

  // 6. Rewrite index.html to point to minified/obfuscated bundles & strip HTML comments
  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

  html = html.replace(
    /<script\s+src="script\/security-guard\.js"><\/script>/i,
    '<script src="script/security-guard.min.js"></script>'
  );
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="css\/style\.css"\s*\/?>/i,
    '<link rel="stylesheet" href="css/style.min.css" />'
  );
  html = html.replace(
    /<script\s+src="script\/site-config\.js"><\/script>\s*<script\s+src="script\/main\.js"><\/script>/i,
    '<script src="script/app.bundle.min.js"></script>'
  );

  // Strip HTML comments
  html = html.replace(/<!--[\s\S]*?-->/g, "");

  fs.writeFileSync(path.join(DIST, "index.html"), html, "utf8");

  console.log("Build complete: dist/ generated with minified CSS, domain lock, and obfuscated JS.");
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
