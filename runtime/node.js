import { start, runScript } from "./common";
import { fs } from "memfs";
import path from "path-browserify";
import events from "events";
import assert from "assert";
import stream from "stream-browserify";
import buffer from "buffer";
import { Buffer } from "buffer";
globalThis.Buffer = Buffer;
globalThis.process = process;
const http = {
  createServer(handler) {
    return {
      listen(port, host, callback) {
        if (typeof host === "function") callback = host;
        callback?.();
        globalThis.request = async (url, method = "GET") => {
          const res = {
            statusCode: 200,
            headers: {},
            setHeader(k, v) {
              this.headers[k] = v;
            },
            writeHead(status, headers) {
              this.statusCode = status;
              this.headers = headers;
              return this;
            },
            end(body = "") {
              this.body = String(body);
            },
          };
          await handler({ url, method }, res);
          return { status: res.statusCode, body: res.body };
        };
        console.log("Virtual HTTP · " + port);
        return this;
      },
    };
  },
};
start(async (data) => {
  process.argv = [
    "node",
    "app.mjs",
    ...data.args.trim().split(/\s+/).filter(Boolean),
  ];
  const count = await runScript(data, {
    fs,
    "fs/promises": fs.promises,
    path,
    events,
    assert,
    "assert/strict": assert.strict,
    stream,
    buffer,
    process,
    http,
    url: { URL, URLSearchParams },
  });
  if (globalThis.request) console.log(await request(data.url || "/"));
  return count;
});
