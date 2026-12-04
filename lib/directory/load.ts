import fs from "fs";
import path from "path";
import { buildDirectory } from "@/lib/directory/build";
import type { Directory } from "@/lib/directory/types";

const DATA_DIR = path.join(process.cwd(), "data", "directory");

function readJson(filename: string): unknown {
  const file = path.join(DATA_DIR, filename);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function loadDirectory(): Directory {
  const csv = fs.readFileSync(path.join(DATA_DIR, "listings.csv"), "utf8");
  return buildDirectory(csv, readJson("removals.json"), readJson("overrides.json"));
}

let cached: Directory | null = null;

export function getDirectory(): Directory {
  if (!cached) cached = loadDirectory();
  return cached;
}
