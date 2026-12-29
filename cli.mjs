#!/usr/bin/env node
import { calculateKdpCover } from "./index.mjs";

const args = process.argv.slice(2);
const map = {};
for (let i = 0; i < args.length; i += 2) {
  const k = args[i]?.replace(/^--/, "");
  const v = args[i + 1];
  if (k && v !== undefined) map[k] = v;
}

const trimWidthIn = Number(map.width ?? 6);
const trimHeightIn = Number(map.height ?? 9);
const pageCount = Number(map.pages ?? 200);
const paperType = map.paper ?? "white";

const res = calculateKdpCover({ trimWidthIn, trimHeightIn, pageCount, paperType });
console.log(JSON.stringify(res, null, 2));
