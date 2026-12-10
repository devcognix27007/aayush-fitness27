// "@gym-profile" is resolved at build time by the webpack alias in next.config.mjs
// (GYM env var → content/gyms/<slug>.ts). It is deliberately NOT a tsconfig path:
// Next applies tsconfig paths before webpack aliases, which pinned every build to aayush.ts.
declare module "@gym-profile" {
  import type { GymProfile } from "./types";
  const profile: GymProfile;
  export default profile;
}
