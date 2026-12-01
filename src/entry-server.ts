import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import App from "./App.vue";
export async function render(page: Record<string, unknown>) {
  return renderToString(createSSRApp(App, { page }));
}
