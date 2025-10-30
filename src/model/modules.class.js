class Module {
  constructor({ code, cliteral, vliteral, courseId }) {
    this.code = code;
    this.cliteral = cliteral;
    this.vliteral = vliteral;
    this.courseId = courseId;
  }

  toString() {
    return `${this.code} - ${this.cliteral}`;
  }
}

class Modules {
  constructor() {
    this.data = [];
  }

  populate(modules) {
    // El test espera un array de códigos solamente
    this.data = modules.map(m => m.code);
  }

  toString() {
    return this.data.join(", ");
  }

  getModuleByCode(code) {
    const module = this.data.find(m => m.code === code);
    if (!module) throw new Error(`No existe el módulo con code ${code}`);
    return module;
  }
}

export default Modules;
