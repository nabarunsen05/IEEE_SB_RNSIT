
import path from "path";
import { fileURLToPath } from "url";

/** @type {import('next').NextConfig} */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.1.116"],
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
