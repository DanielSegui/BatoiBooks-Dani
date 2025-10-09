import Book from './book.class.js'

export default class Books {
constructor() {
this.data = []
}

populate(books) {
this.data = books.map(
b =>
new Book({
id: b.id,
userId: b.userId,
moduleCode: b.moduleCode,
publisher: b.publisher,
price: b.price,
pages: b.pages,
status: b.status,
photo: b.photo || '',
comments: b.comments || '',
soldDate: b.soldDate || ''
})
)
}

addBook(bookData) {
const newId = this.data.length
? this.data.reduce((max, b) => Math.max(max, b.id), 0) + 1
: 1

const newBook = new Book({ ...bookData, id: newId })
this.data.push(newBook)
return newBook


}

removeBook(id) {
const index = this.data.findIndex(b => b.id === id)
if (index === -1) throw new Error('Libro con id ${id} no encontrado')
this.data.splice(index, 1)
}

changeBook(bookData) {
const index = this.data.findIndex(b => b.id === bookData.id)
if (index === -1) throw new Error('Libro con id ${bookData.id} no encontrado')
this.data[index] = new Book(bookData)
return this.data[index]
}

getBookById(bookId) {
const book = this.data.find(b => b.id === bookId)
if (!book) throw new Error('Libro con id ${bookId} no encontrado')
return book
}

getBookIndexById(bookId) {
const index = this.data.findIndex(b => b.id === bookId)
if (index === -1) throw new Error('Libro con id ${bookId} no encontrado')
return index
}

bookExists(userId, moduleCode) {
return this.data.some(
b => b.userId === userId && b.moduleCode === moduleCode
)
}

booksFromUser(userId) {
return this.data.filter(b => b.userId === userId)
}

booksFromModule(moduleCode) {
return this.data.filter(b => b.moduleCode === moduleCode)
}

booksCheeperThan(price) {
return this.data.filter(b => b.price <= price)
}

booksWithStatus(status) {
return this.data.filter(b => b.status === status)
}

averagePriceOfBooks() {
if (this.data.length === 0) return '0.00 €'
const avg =
this.data.reduce((sum, b) => sum + b.price, 0) / this.data.length
return `${avg.toFixed(2)} €`
}

booksOfTypeNotes() {
return this.data.filter(b => b.publisher === 'Apunts')
}

booksNotSold() {
return this.data.filter(b => !b.soldDate || b.soldDate === '')
}

incrementPriceOfbooks(percentage) {
  this.data.forEach(b => {
    b.price = parseFloat((b.price * (1 + percentage)).toFixed(2))
  })
  return this.data
}

toString() {
return this.data.map(b => b.toString()).join('\n')
}
}