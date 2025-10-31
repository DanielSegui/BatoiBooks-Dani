import View from './view.class.js'
import Books from '../model/books.class.js'
import Modules from '../model/modules.class.js'

const view = new View()
const books = new Books()
const modules = new Modules()
const controller = new Controller(view, books, modules)


export default class Controller {
  constructor(view, users, books, modules) {
    this.view = view
    this.users = users
    this.books = books
    this.modules = modules
  }

  async init() {
    try {
      // Modules obtiene datos de la API
      await this.modules.populate()
      this.view.displayModules(this.modules.data)
      // Books y Users usan populate "clásico"
      this.view.displayBooks(this.books.data)
    } catch (error) {
      this.view.showMessage(error)
    }
  }

  async handleSubmitBook(bookData) {
    try {
      const newBook = this.books.addBook(bookData) // Mantener versión original
      this.view.displayBook(newBook)
    } catch (error) {
      this.view.showMessage(error)
    }
  }

  async handleRemoveBook(bookId) {
    try {
      this.books.removeBook(bookId) // Mantener versión original
      this.view.removeBook(bookId)
    } catch (error) {
      this.view.showMessage(error)
    }
  }
}
