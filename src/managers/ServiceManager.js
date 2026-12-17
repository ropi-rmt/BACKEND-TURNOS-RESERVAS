export class ServiceManager {
  constructor() {
    this.services = [];
    this.currentId = 1;
  }

  getServices() {
    return this.services;
  }

  getServiceById(id) {
    const service = this.services.find(
      service => service.id === Number(id)
    ); return service ?? null;
  }


  validateService(serviceData) {

    if (
      typeof serviceData !== "object" ||
      serviceData === null ||
      Array.isArray(serviceData)
    ) {
      throw new Error("Los datos del servicio deben ser un objeto");
    }


    const {
      name,
      description,
      duration,
      price,
      category,
      available
    } = serviceData;


    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("El nombre es obligatorio y debe ser un texto");
    }

    if (typeof description !== "string" || description.trim() === "") {
      throw new Error("La descripción es obligatoria y debe ser un texto");
    }

    if (!Number.isFinite(duration) || duration <= 0) {
      throw new Error("La duración debe ser un número mayor que cero");
    }

    if (!Number.isFinite(price) || price < 0) {
      throw new Error("El precio debe ser un número mayor o igual que cero");
    }

    if (typeof category !== "string" || category.trim() === "") {
      throw new Error("La categoría es obligatoria y debe ser un texto");
    }

    if (typeof available !== "boolean") {
      throw new Error("La disponibilidad debe ser un booleano");
    }

    return {
      name,
      description,
      duration,
      price,
      category,
      available
    };
  }

  addService(serviceData) {

    const validatedData = this.validateService(serviceData);

    const newService = {
      id: this.currentId++,
      ...validatedData
    };

    this.services.push(newService);

    return newService;
  }

  updateService(id, updatedData) {
    const index = this.services.findIndex(
      service => service.id === Number(id)
    );

    if (index === -1) {
      return null;
    }

    if (
      typeof updatedData !== "object" ||
      updatedData === null ||
      Array.isArray(updatedData)
    ) {
      throw new Error("Los datos de actualización deben ser un objeto");
    }

    const currentService = this.services[index];

    const validatedData = this.validateService({
      ...currentService,
      ...updatedData
    });

    const updatedService = {
      id: currentService.id,
      ...validatedData
    };

    this.services[index] = updatedService;

    return updatedService;
  }

  deleteService(id) {
    const index = this.services.findIndex(
      service => service.id === Number(id)
    );

    if (index === -1) {
      return null;
    }

    const [deletedService] = this.services.splice(index, 1);

    return deletedService;
  }
}