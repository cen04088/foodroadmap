export const BROADCAST_IMAGES: Record<string, string> = {
  또간집: "/broadcasts/ttoganjib.jpg",
  전현무계획: "/broadcasts/jeonhyeonmu.jpg",
  쯔양: "/broadcasts/tzuyang.jpg",
  비밀이야: "/broadcasts/bimirya.jpg",
  "허영만의 백반기행": "/broadcasts/baekban.jpg",
  백년가게: "/broadcasts/baengnyeon.jpg",
  "맛있는 녀석들": "/broadcasts/matnyeoseok.jpg",
  김사원세끼: "/broadcasts/kimsawon.jpg",
  "한국인의 밥상": "/broadcasts/bapsang.jpg",
  흑백요리사: "/broadcasts/heukbaek.jpg",
  먹을텐데: "/broadcasts/meogeulteonde.jpg",
  "공간 탐닉": "/broadcasts/tamnik.jpg",
  더들리: "/broadcasts/dudley.jpg",
  육식맨: "/broadcasts/yooxicman.jpg",
};

export function getBroadcastImage(name: string): string | null {
  const path = BROADCAST_IMAGES[name];
  // GitHub Pages 하위 경로(basePath)에서도 public/ 이미지가 열리도록 접두사를 붙인다.
  return path ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}` : null;
}
