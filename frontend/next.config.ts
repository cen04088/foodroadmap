import type { NextConfig } from "next";

// GitHub Pages는 https://<user>.github.io/<repo>/ 하위 경로에서 열리므로 basePath를 맞춘다.
// 로컬 개발에서는 NEXT_PUBLIC_BASE_PATH를 비워 두면 루트(/)에서 그대로 동작한다.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // 페이지가 전부 클라이언트 렌더링이라 정적 파일(out/)로 내보낸다.
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
