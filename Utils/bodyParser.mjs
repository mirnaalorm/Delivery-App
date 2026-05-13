const MAX_BODY_BYTES = 1024 * 10; // 10 KB

// reads the raw POST body from the request stream and returns it as a plain object
export const parseBody = (req) =>
  new Promise((resolve, reject) => {
    let raw = "";
    let totalBytes = 0;

    req.on("data", (chunk) => {
      totalBytes += chunk.length;

      if (totalBytes > MAX_BODY_BYTES) {
        req.destroy();
        return reject(new Error("Request body too large"));
      }

      raw += chunk;
    });

    req.on("end", () => {
      resolve(Object.fromEntries(new URLSearchParams(raw)));
    });

    req.on("error", reject);
  });
