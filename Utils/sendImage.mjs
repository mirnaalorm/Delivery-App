import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HTTP_STATUS } from "./constants.mjs";

const __dirName = path.dirname(fileURLToPath(import.meta.url));

export const sendImage = async (res, fileName) => {
  const imagePath = path.join(__dirName, "..", "Views", "Images", fileName);
  const image = await fs.readFile(imagePath);

  res.writeHead(HTTP_STATUS.OK, {
    "Content-Type": "image/png",
  });

  res.end(image);
};