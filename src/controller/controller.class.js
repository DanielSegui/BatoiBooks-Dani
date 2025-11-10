import View from "../view/view.class";
import Users from "../model/users.class";
import Books from "../model/books.class";
import Cart from "../model/cart.class";
import Modules from "../model/modules.class";

export default class Controller {
  constructor() {
    this.model= {
      books: new Books(),
      modules: new Modules(),
      users: new Users(),
      cart: new Cart(),
    };
    this.view = new View();
  }

  async init() {
    try {
      await Promise.all([
        this.model.users.populate(),
        this.model.books.populate(),
        this.model.modules.populate(),
        this.model.cart.populate(),
      ]);
    } catch (error) {
      this.view.renderMessage("error", "Error de BBDD: " + error);
    }

    this.view.renderModulesInSelect(this.modules.data);
    
    this.books.data.forEach((book) => {
      this.view.renderBook(book);
    });
  }

  handleBookButonClicked(action, bookId){
    const book = this.model.books.getBookById(bookId);  
    switch (action) {
        case 'remove':
          this.handleRemoveBook(bookId);
          break;
          case 'cart':
            this.model.cart.addItem(book);
            break;
          case 'edit':
            this.view.renderBookInForm(book)
          default:
            break;
      }
  }

  async handleSubmitBook(payload) {
    try {
      const newBook = await this.books.addBook(payload);
      this.view.renderBook(newBook);
      this.view.renderMessage("info", "Libro añadido correctamente");
    } catch (error) {
      this.view.renderMessage("error", "Error al añadir el libro: " + error);
    }
  }

  async handleRemoveBook(idToRemove) {
    if (!confirm('¿Estas seguro de que quieres borrar el libro con id ' + idToRemove + '?')) return;
    idToRemove = parseInt(idToRemove);
    try {
      await this.books.removeBook(idToRemove);
      this.view.removeBook(idToRemove);
      this.view.renderMessage("info", "Libro eliminado correctamente");
    } catch (error) {
      this.view.renderMessage("error", "Error al eliminar el libro: " + error);
    }
  }
}