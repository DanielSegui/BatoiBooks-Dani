import Module from './module.class.js'

export default class Modules {
    constructor(){
        this.data = [];
    }

    populate(modulesArray) {
    this.data = [];
    modulesArray.forEach(m =>
      this.data.push(new Module(m.id, m.name, m.description, m.duration))
    );
  }

  addModule() {
  
  }

  changeModule() {
  }

  getModuleById(id) {
    const module = this.data.find(m => m.id === id);
    if (!module) throw new Error(`Módulo con id ${id} no encontrado`);
    return module;
  }

  getModuleIndexById(id) {
    const index = this.data.findIndex(m => m.id === id);
    if (index === -1) throw new Error(`Módulo con id ${id} no encontrado`);
    return index;
  }

  getModuleByCode(moduleCode) {
    const mod = this.data.find(m => m.code === moduleCode)
    if (!mod) throw new Error(`Módulo con código ${moduleCode} no encontrado`)
    return mod
  }

  toString() {
    return this.data.map(m => m.toString()).join('\n');
  }
}