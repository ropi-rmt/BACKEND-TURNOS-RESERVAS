import config from "./config/env.config.js";
import { app } from "./app.js";

console.log("Aplicación:", app.name);
console.log("Versión:", app.version);
console.log("Estado:", app.status);

console.log("Configuración correcta");
console.log("Puerto:", config.port);
console.log("Entorno:", config.nodeEnv);