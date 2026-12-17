
import { ServiceManager } from "./managers/ServiceManager.js";

const manager = new ServiceManager();


// CREAR SERVICIOS

console.log("\n--- CREAR SERVICIOS ---");

manager.addService({
  name: "Manicura",
  description: "Manicura tradicional",
  duration: 30,
  price: 2000,
  category: "Estética",
  available: true
});

manager.addService({
  name: "Masaje",
  description: "Masaje relajante",
  duration: 60,
  price: 5000,
  category: "Bienestar",
  available: true
});


// OBTENER TODOS LOS SERVICIOS

console.log("\n--- TODOS LOS SERVICIOS ---");

console.log(manager.getServices());


// BUSCAR UN SERVICIO

console.log("\n--- BUSCAR SERVICIO ---");

console.log(manager.getServiceById(1));


// ACTUALIZAR UN SERVICIO

console.log("\n--- ACTUALIZAR SERVICIO ---");

console.log(manager.updateService(1, {
  price: 2500,
  duration: 45
}));


// ELIMINAR UN SERVICIO

console.log("\n--- ELIMINAR SERVICIO ---");

console.log(manager.deleteService(2));


// BUSCAR UN SERVICIO INEXISTENTE

console.log("\n--- BUSCAR SERVICIO ELIMINADO ---");

console.log(manager.getServiceById(2));


// ESTADO FINAL

console.log("\n--- ESTADO FINAL ---");

console.log(manager.getServices());
