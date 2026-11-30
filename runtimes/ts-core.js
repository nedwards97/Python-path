/* TypeScript support: type-checks learner code with the real TypeScript compiler (strict mode), then hands the
   JavaScript output to PPJS. Works in the app's worker (TypeScript and its lib files fetched from the CDN, then cached)
   and in Node for the course tests (local files). */
(function (G) {
  const VERSION = "6.0.2";
  const MAIN = "/main.ts", GLOBALS_FILE = "/pp-globals.d.ts";
  // The app's console/timers live in PPJS rather than the DOM, so declare just what lessons use instead of the 1.7 MB DOM lib.
  const GLOBALS = `
interface Console { log(...data: any[]): void; info(...data: any[]): void; warn(...data: any[]): void; error(...data: any[]): void; debug(...data: any[]): void; trace(...data: any[]): void; table(data: any): void; dir(item: any): void; group(...label: any[]): void; groupEnd(): void; count(label?: string): void; time(label?: string): void; timeEnd(label?: string): void; assert(condition?: boolean, ...data: any[]): void; }
declare var console: Console;
declare function prompt(message?: string): string | null;
declare function alert(message?: any): void;
declare function setTimeout(handler: (...args: any[]) => void, timeout?: number, ...args: any[]): number;
declare function clearTimeout(id?: number): void;
declare function setInterval(handler: (...args: any[]) => void, timeout?: number, ...args: any[]): number;
declare function clearInterval(id?: number): void;
declare function queueMicrotask(callback: () => void): void;
declare function structuredClone<T>(value: T): T;
declare var performance: { now(): number };
`;
  const OPTS = () => ({
    strict: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force,
    lib: ["lib.es2023.d.ts"], noEmitOnError: false, skipLibCheck: true, types: [], noUnusedLocals: false,
    useDefineForClassFields: true, exactOptionalPropertyTypes: false, noImplicitOverride: true, noFallthroughCasesInSwitch: true,
    erasableSyntaxOnly: false, verbatimModuleSyntax: false, isolatedModules: false, allowUnreachableCode: true,
  });
  let ts = null, libs = null, libFiles = {}, libSF = {}, loading = null;

  // loadLib(name) -> Promise<string> ; loadTS() -> Promise<ts>
  async function ready(loadTS, loadLib) {
    if (libs) return;
    if (loading) return loading;
    loading = (async () => {
      ts = await loadTS();
      const want = ["lib.es2023.d.ts"], seen = new Set();
      while (want.length) {
        const batch = want.splice(0).filter(n => !seen.has(n)); batch.forEach(n => seen.add(n));
        const texts = await Promise.all(batch.map(loadLib));
        batch.forEach((n, i) => {
          libFiles["/" + n] = texts[i];
          for (const m of texts[i].matchAll(/\/\/\/\s*<reference\s+lib="([^"]+)"/g)) { const f = "lib." + m[1].toLowerCase() + ".d.ts"; if (!seen.has(f)) want.push(f); }
        });
      }
      libFiles[GLOBALS_FILE] = GLOBALS;
      libs = true;
    })();
    try { await loading; } catch (e) { loading = null; throw e; }
  }

  function compile(src) {
    const opts = OPTS();
    const files = Object.assign({}, libFiles, {[MAIN]: src});
    const host = {
      getSourceFile(name, lang) {
        if (name === MAIN) return ts.createSourceFile(name, src, lang || ts.ScriptTarget.ES2022, true);
        if (libSF[name]) return libSF[name];
        const t = files[name]; if (t == null) return undefined;
        return (libSF[name] = ts.createSourceFile(name, t, lang || ts.ScriptTarget.ES2022, true));
      },
      getDefaultLibFileName: () => "/lib.es2023.d.ts", getDefaultLibLocation: () => "/",
      writeFile() {}, getCurrentDirectory: () => "/", getDirectories: () => [], getCanonicalFileName: f => f,
      useCaseSensitiveFileNames: () => true, getNewLine: () => "\n", fileExists: f => f in files, readFile: f => files[f],
      directoryExists: () => true,
    };
    const program = ts.createProgram({rootNames: [GLOBALS_FILE, MAIN], options: opts, host});
    const sf = program.getSourceFile(MAIN);
    const diags = [...program.getSyntacticDiagnostics(sf), ...program.getSemanticDiagnostics(sf)]
      .filter(d => d.category === ts.DiagnosticCategory.Error)
      .map(d => ({code: d.code, msg: ts.flattenDiagnosticMessageText(d.messageText, "\n"), line: d.file && d.start != null ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : null}));
    // Top-level names and their types, for lesson checks: types.total === "number"
    const checker = program.getTypeChecker(), types = {}, kinds = {};
    const F = ts.TypeFormatFlags.NoTruncation;
    const put = (id, node, kind) => { if (!id) return; try { types[id.text] = checker.typeToString(checker.getTypeAtLocation(node || id), undefined, F); kinds[id.text] = kind; } catch (e) {} };
    for (const st of sf.statements) {
      if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) { if (ts.isIdentifier(d.name)) put(d.name, d.name, "var"); }
      else if (ts.isFunctionDeclaration(st)) put(st.name, st.name, "function");
      else if (ts.isClassDeclaration(st)) put(st.name, st.name, "class");
      else if (ts.isTypeAliasDeclaration(st)) { types[st.name.text] = st.type.getText(sf); kinds[st.name.text] = "type"; }
      else if (ts.isInterfaceDeclaration(st)) { types[st.name.text] = "interface"; kinds[st.name.text] = "interface"; }
      else if (ts.isEnumDeclaration(st)) { types[st.name.text] = "enum"; kinds[st.name.text] = "enum"; }
    }
    const out = ts.transpileModule(src, {compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, useDefineForClassFields: true, verbatimModuleSyntax: false, sourceMap: true}, reportDiagnostics: false, fileName: "main.ts"});
    // Keep line numbers: blank out (rather than delete) export markers, and map output lines back to source lines.
    const js = out.outputText.replace(/^export \{\};?[ \t]*$/gm, "").replace(/^export (default )?(?=(async |const |let |var |function|class|abstract class|enum))/gm, "").replace(/^\/\/# sourceMappingURL.*$/gm, "");
    return {js, diags, types, kinds, lines: lineMap(out.sourceMapText)};
  }

  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function lineMap(mapText) {
    // Decode just enough of the source map: for each generated line, the original line of its first segment.
    const res = []; if (!mapText) return res;
    let srcLine = 0;
    JSON.parse(mapText).mappings.split(";").forEach((line, gi) => {
      let first = null;
      for (const seg of line.split(",")) {
        if (!seg) continue;
        const v = []; let shift = 0, val = 0;
        for (const ch of seg) { let d = B64.indexOf(ch); const cont = d & 32; d &= 31; val += d << shift; if (cont) shift += 5; else { v.push(val & 1 ? -(val >> 1) : val >> 1); val = 0; shift = 0; } }
        if (v.length >= 4) { srcLine += v[2]; if (first === null) first = srcLine; }
      }
      res[gi] = first === null ? null : first + 1;
    });
    return res;
  }

  // Run TypeScript like PPJS.run: type errors stop the program (as `tsc --noEmitOnError` would) unless allowErrors.
  async function run(src, check, stdin, opts) {
    opts = opts || {};
    let c;
    try { c = compile(src); } catch (e) { return {out: "", err: {type: "Error", msg: "The TypeScript compiler hit a problem: " + e.message, line: null}, ok: null, fb: ""}; }
    const pre = "const types = " + JSON.stringify(c.types) + ", kinds = " + JSON.stringify(c.kinds) + ", tsErrors = " + JSON.stringify(c.diags) + ", tsSrc = " + JSON.stringify(src) + ";\n";
    if (c.diags.length && !opts.allowErrors) {
      const d = c.diags[0];
      const res = {out: "", err: {type: "TypeScript error", msg: "TS" + d.code + ": " + d.msg + (c.diags.length > 1 ? "\n(and " + (c.diags.length - 1) + " more type error" + (c.diags.length > 2 ? "s" : "") + ")" : ""), line: d.line}, ok: null, fb: "", tsErrors: c.diags};
      if (check && opts.checkOnErrors) {
        // Some checks are about the errors themselves (e.g. "make this fail to compile").
        const r = await G.PPJS.run("", pre + check, "", opts);
        return Object.assign(r, {tsErrors: c.diags});
      }
      return res;
    }
    // Line numbers: TypeScript erases types but keeps statements on their lines in nearly all lesson code.
    const r = await G.PPJS.run(c.js, check ? pre + check : "", stdin, opts);
    if (r.err && r.err.line) { const m = c.lines[r.err.line - 1]; if (m) r.err.line = m; }
    r.tsErrors = c.diags;
    return r;
  }

  G.PPTS = {VERSION, ready, compile, run, get ts() { return ts; }};
})(typeof self !== "undefined" ? self : globalThis);
