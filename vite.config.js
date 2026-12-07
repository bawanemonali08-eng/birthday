import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// build केल्यावर dist/index.html ही एकच स्वयंपूर्ण फाइल मिळते (शेअर करायला सोपी).
export default defineConfig({
  plugins: [react(), viteSingleFile()],
});
