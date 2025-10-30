import Book from './book.class.js'
import { getDBBooks, addDBBook, removeDBBook, changeDBBook } from '../services/api.js'

const NOTES = 'Apunts'

export default class Books {
  constructor() {
    this.data = []
  }

  async populate() {
    const books = await getDBBooks()
    this.data = books.map(item => new Book(item))
  }

  async addBook(bookData) {
    const addedBook = await addDBBook(bookData)
    const newBook = new Book(addedBook)
    this.data.push(newBook)
    return newBook
  }

  async removeBook(bookId) {
    await removeDBBook(bookId)
    const index = this.getBookIndexById(bookId)
    this.data.splice(index, 1)
  }

  async changeBook(book) {
    const updatedBook = await changeDBBook(book)
    const index = this.getBookIndexById(book.id)
    const modifiedBook = new Book(updatedBook)
    this.data.splice(index, 1, modifiedBook)
    return modifiedBook
  }

  toString() {
    let text = `Books: ${this.data.length}`
    this.data.forEach(item => text += `\n${item.toString()}`)
    return text
  }

  getBookById(bookId) {
    const book = this.data.find(item => item.id === bookId)
    if (!book) throw new Error(`No existe el libro con id ${bookId}`)
    return book
  }

  getBookIndexById(bookId) {
    const index = this.data.findIndex(item => item.id === bookId)
    if (index === -1) throw new Error(`No existe el libro con id ${bookId}`)
    return index
  }

  bookExists(userId, moduleCode) {
    return !!this.data.find(item => item.userId === userId && item.moduleCode === moduleCode)
  }

  booksFromUser(userId) {
    return this.data.filter(item => item.userId === userId)
  }

  booksFromModule(moduleCode) {
    return this.data.filter(item => item.moduleCode === moduleCode)
  }

  booksCheeperThan(price) {
    return this.data.filter(item => item.price <= price)
  }

  booksWithStatus(status) {
    return this.data.filter(item => item.status === status)
  }

  averagePriceOfBooks(books = this.data) {
    if (books.length === 0) return '0.00 €'
    const sum = books.reduce((total, item) => total + item.price, 0)
    return (sum / books.length).toFixed(2) + ' €'
  }

  booksOfTypeNotes(books = this.data) {
    return books.filter(item => item.publisher === NOTES)
  }

  booksNotSold(books = this.data) {
    return books.filter(item => !item.soldDate)
  }
}
