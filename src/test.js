import { ServiceManager } from "./managers/ServiceManager.js";

const manager = new ServiceManager();

const servicio = manager.addService({
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 30,
  price: 2000,
  category: "Estética",
  available: true
});

console.log("Servicio creado:");
console.log(servicio);

console.log("Todos los servicios:");
console.log(manager.getServices());

try {
  manager.updateService(1, {
    price: -500
  });
} catch (error) {
  console.log(error.message);
}

console.log(manager.getServiceById(1));