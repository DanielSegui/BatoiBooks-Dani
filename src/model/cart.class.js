export default class Cart {
  constructor() {
    this.data = [];
  }

  async populate() {

  }

  getBookById(bookId) {
    return this.data.find((item) => item.id === bookId) || {};
  }

  addItem(book) {
    const exists = this.data.find((item) => item.id === book.id);
    if (exists) {
      throw new Error(`El libro con id ${book.id} ya está en el carrito`);
    }

    this.data.push({ ...book });
  }

  removeItem(bookId) {
    const index = this.data.findIndex((item) => item.id === bookId);
    if (index === -1) {
      throw new Error(`No existe el libro con id ${bookId}`);
    }

    this.data.splice(index, 1);
  }

  toString() {
    if (this.data.length === 0) return "Carrito vacío";

    let text = `Carrito (${this.data.length} libros):`;
    this.data.forEach(item => {
      text += `\n- ${item.id}: ${item.publisher} (${item.price} €)`;
    });
    return text;
  }
}
