import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import { wsService } from "./utils/websocketService";

const app = createApp(App);

const websocketUrl = import.meta.env.VITE_WS_URL || "ws://localhost:5000/stream";
wsService.connect(websocketUrl);
app.config.globalProperties.$wss = wsService;

app
  .use(router)
  .use(createPinia())
  .mount("#app");
