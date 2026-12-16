console.log("Sistema de gestión de turnos y reservas");

import { ServiceManager } from "./src/managers/ServiceManager.js";

const manager = new ServiceManager();

manager.addService({
  id: 1,
  name: "Consulta",
  price: 5000
});

console.log(manager.getServices());

console.log(manager.getServiceById(1));

console.log("probando");
