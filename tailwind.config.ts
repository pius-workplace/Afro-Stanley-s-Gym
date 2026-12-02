import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { forest: "#104C2A", ember: "#EF3219", ink: "#101410" } } },
  plugins: []
};
export default config;
