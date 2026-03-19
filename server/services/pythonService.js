import { spawn } from "child_process";

export const runImageMatch = (img1, img2) => {
  return new Promise((resolve, reject) => {
    const process = spawn("python", [
      "python/match_image.py",
      img1,
      img2,
    ]);

    let result = "";

    process.stdout.on("data", (data) => {
      result += data.toString();
    });

    process.stderr.on("data", (data) => {
      console.error("Python error:", data.toString());
    });

    process.on("close", () => {
      try {
        const parsed = JSON.parse(result);
        resolve(parsed);
      } catch (err) {
        reject("Failed to parse Python output");
      }
    });
  });
};