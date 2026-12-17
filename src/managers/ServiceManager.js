export class ServiceManager {
  constructor() {
    this.services = [];
    this.currentId = 1;
  }

  addService(service) {

    const newService = {
      ...service,
      id: this.currentId++
    };

    this.services.push(service);

    return newService;
  }

  getServices() {
    return this.services;
  }

  getServiceById(id) {
    return this.services.find(
      service => service.id === id
    );
  }
}
