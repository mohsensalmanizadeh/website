const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const JavaScriptObfuscator = require("javascript-obfuscator");
const { minify } = require("html-minifier-terser");
const CleanCSS = require("clean-css");

const dist = path.join(__dirname, "dist");
const src = path.join(__dirname, "src");
const publicDir = path.join(__dirname, "public");

// -------------------------
// Clean Dist
// -------------------------

if (fs.existsSync(dist)) {
  fs.rmSync(dist, { recursive: true, force: true });
}

fs.mkdirSync(dist, { recursive: true });

// -------------------------
// Tailwind CSS Build
// -------------------------

console.log("Building Tailwind CSS...");

execSync(
  "npx @tailwindcss/cli -i ./src/input.css -o ./dist/src/output.css --minify",
  { stdio: "inherit" },
);

// -------------------------
// JavaScript Obfuscator
// -------------------------

const obfuscatorOptions = {
  compact: true,
  controlFlowFlattening: true,
  deadCodeInjection: true,
  stringArray: true,
  stringArrayEncoding: ["base64"],
  stringArrayThreshold: 0.75,
};

// -------------------------
// File Processor
// -------------------------

async function processDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });

  const files = fs.readdirSync(source, { withFileTypes: true });

  for (const file of files) {
    const sourcePath = path.join(source, file.name);
    const destinationPath = path.join(destination, file.name);

    if (file.isDirectory()) {
      await processDirectory(sourcePath, destinationPath);
      continue;
    }

    const extension = path.extname(file.name).toLowerCase();

    // Skip Tailwind input and generated output
    if (
      sourcePath === path.join(src, "input.css") ||
      sourcePath === path.join(src, "output.css")
    ) {
      continue;
    }

    let content;

    // JavaScript
    if (extension === ".js") {
      console.log(`Obfuscating: ${file.name}`);

      content = fs.readFileSync(sourcePath, "utf8");

      const obfuscated = JavaScriptObfuscator.obfuscate(
        content,
        obfuscatorOptions,
      );

      fs.writeFileSync(destinationPath, obfuscated.getObfuscatedCode());
    }

    // CSS
    else if (extension === ".css") {
      console.log(`Minifying CSS: ${file.name}`);

      content = fs.readFileSync(sourcePath, "utf8");

      const result = new CleanCSS({ level: 2 }).minify(content);

      if (result.errors.length) {
        throw new Error(result.errors.join("\n"));
      }

      fs.writeFileSync(destinationPath, result.styles);
    }

    // JSON
    else if (extension === ".json") {
      console.log(`Minifying JSON: ${file.name}`);

      content = fs.readFileSync(sourcePath, "utf8");

      const result = JSON.stringify(JSON.parse(content));

      fs.writeFileSync(destinationPath, result);
    }

    // HTML
    else if (extension === ".html") {
      console.log(`Minifying HTML: ${file.name}`);

      content = fs.readFileSync(sourcePath, "utf8");

      const result = await minify(content, {
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeEmptyAttributes: true,
        useShortDoctype: true,
        minifyCSS: true,
        minifyJS: true,
      });

      fs.writeFileSync(destinationPath, result);
    }

    // Other files
    else {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

// -------------------------
// Process Source Files
// -------------------------

async function build() {
  console.log("Processing source files...");

  await processDirectory(src, path.join(dist, "src"));

  // -------------------------
  // Minify Root HTML Files
  // -------------------------

  console.log("Minifying root HTML files...");

  const htmlFiles = ["index.html", "project.html"];

  for (const file of htmlFiles) {
    const sourcePath = path.join(__dirname, file);

    if (!fs.existsSync(sourcePath)) continue;

    const html = fs.readFileSync(sourcePath, "utf8");

    const minifiedHTML = await minify(html, {
      collapseWhitespace: true,
      removeComments: true,
      removeRedundantAttributes: true,
      removeEmptyAttributes: true,
      useShortDoctype: true,
      minifyCSS: true,
      minifyJS: true,
    });

    fs.writeFileSync(path.join(dist, file), minifiedHTML);

    console.log(`Minified: ${file}`);
  }
  // -------------------------
  // Copy Public Folder
  // -------------------------

  console.log("Copying public assets...");

  if (fs.existsSync(publicDir)) {
    const publicFiles = fs.readdirSync(publicDir);

    for (const file of publicFiles) {
      const sourcePath = path.join(publicDir, file);
      const destinationPath = path.join(dist, file);

      fs.cpSync(sourcePath, destinationPath, {
        recursive: true,
      });
    }
  }

  // -------------------------
  // Copy SEO Files
  // -------------------------

  for (const file of ["robots.txt", "sitemap.xml", "CNAME"]) {
    const sourcePath = path.join(__dirname, file);

    if (fs.existsSync(sourcePath)) {
      fs.copyFileSync(sourcePath, path.join(dist, file));
    }
  }

  console.log("-------------------------");
  console.log("Build completed successfully!");
  console.log("All source files processed.");
  console.log("-------------------------");
}

build().catch((error) => {
  console.error("Build failed:", error);
  process.exit(1);
});
