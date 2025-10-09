const NOTA_TYPE = "Apunts";

function getBookById(books, bookId){
  const book = books.find(b => b.id === bookId)
  if(!book) throw new Error("El libro no existe");
  return book
}

function getBookIndexById(books, bookId){
  const indice = books.findIndex(b => b.id === bookId)
  if(indice == -1) throw new Error("El libro que se  usca no ha sido encontrado")
    return indice
}

function bookExists(books, userId, moduleCode){
  return books.some(b => b.userId === userId && b.moduleCode === moduleCode)
}

function booksFromUser(books, userId){
  return books.filter(b => b.userId === userId)
}

function booksFromModule(books, moduleCode){
   return books.filter(b => b.moduleCode === moduleCode)
}

function booksCheeperThan(books, price){
  return books.filter(b => b.price <= price)
}

function booksWithStatus(books, status) {
  return books.filter(b => b.status === status)
}

function averagePriceOfBooks(books) {
  if (books.length === 0) return "0.00 €"
  const avg = books.reduce((acc, b) => acc + b.price, 0) / books.length
  return `${avg.toFixed(2)} €`
}

function booksOfTypeNotes(books) {
  return books.filter(b => b.publisher === NOTA_TYPE)
}

function booksNotSold(books) {
  return books.filter(b => b.soldDate === "")
}

function incrementPriceOfbooks(books, percentage) {
  return books.map(b => ({
    ...b,
    price: +(b.price * (1 + percentage)).toFixed(2)
  }))
}

function getUserById(users, userId) {
  const user = users.find(u => u.id === userId)
  if (!user) throw new Error("Usuario con id ${userId} no encontrado")
  return user
}

function getUserIndexById(users, userId) {
  const index = users.findIndex(u => u.id === userId)
  if (index === -1) throw new Error("Usuario con id ${userId} no encontrado")
  return index
}

function getUserByNickName(users, nick) {
  const user = users.find(u => u.nick === nick)
  if (!user) throw new Error("Usuario con nick ${nick} no encontrado")
  return user
}

function getModuleByCode(modules, moduleCode) {
  const mod = modules.find(m => m.code === moduleCode)
  if (!mod) throw new Error("Módulo con código ${moduleCode} no encontrado")
  return mod
}

export {
  getBookById,
  getBookIndexById,
  bookExists,
  booksFromUser,
  booksFromModule,
  booksCheeperThan,
  booksWithStatus,
  averagePriceOfBooks,
  booksOfTypeNotes,
  booksNotSold,
  incrementPriceOfbooks,
  getUserById,
  getUserIndexById,
  getUserByNickName,
  getModuleByCode 
}