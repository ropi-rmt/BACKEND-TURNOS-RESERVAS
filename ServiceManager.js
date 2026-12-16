export class ServiceManager {
  constructor() {
    this.services = [];
  }

  addService(service) {
    this.services.push(service);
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
