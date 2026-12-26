import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, parse, relative } from "node:path";
import { fileURLToPath } from "node:url";

const directory = fileURLToPath(new URL("./icons", import.meta.url));

// Keep the editable SVGs as individual files. Each document (including the
// portfolio iframe) gets one local symbol per file, with no asset requests.
export function flowIconSprite() {
  return {
    name: "flow-icon-sprite",
    configureServer(server) {
      server.watcher.add(directory);
    },
    handleHotUpdate({ file, server }) {
      if (!relative(directory, dirname(file)) && file.endsWith(".svg")) {
        server.ws.send({ type: "full-reload" });
        return [];
      }
    },
    transformIndexHtml() {
      const symbols = readdirSync(directory).filter(name => name.endsWith(".svg")).map(name => {
        const svg = readFileSync(join(directory, name), "utf8").trim();
        const match = /^<svg\b([^>]*)>([\s\S]*)<\/svg>$/.exec(svg);
        if (!match || !match[1].includes('viewBox="0 0 24 24"')) {
          throw new Error(`Expected a 24 × 24 SVG in ${name}`);
        }
        // Solid marks have no default outline. Line icons inherit stroke and
        // fill from the button so selection and contrast work on any surface.
        const stroke = /\bstroke=/.test(match[1]) ? "" : ' stroke="none"';
        return `<symbol id="flow-glyph-${parse(name).name}" viewBox="0 0 24 24"${stroke}>${match[2]}</symbol>`;
      });
      return [{
        tag: "svg",
        attrs: { xmlns: "http://www.w3.org/2000/svg", width: "0", height: "0",
          style: "position:absolute;pointer-events:none", "aria-hidden": "true", focusable: "false" },
        children: symbols.join("\n"),
        injectTo: "body-prepend",
      }];
    },
  };
}
