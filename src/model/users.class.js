import User from './user.class.js'

export default class Users {
constructor() {
this.data = []
}

populate(users) {
this.data = users.map(
u => new User(u.id, u.nick, u.email, u.password)
)
}

addUser(userData) {
let newId;

  if (this.data.length > 0) {
    const maxId = this.data.reduce((max, u) => Math.max(max, u.id), 0);
    newId = maxId + 1;
  } else {
    newId = 1;
  }
const newUser = new User(newId, userData.nick, userData.email, userData.password)
this.data.push(newUser)
return newUser
}

removeUser(id) {
const index = this.data.findIndex(u => u.id === id)
if (index === -1) throw new Error('Usuario con id ${id} no existe')
this.data.splice(index, 1)
}

changeUser(userData) {
const index = this.data.findIndex(u => u.id === userData.id)
if (index === -1) throw new Error('Usuario con id ${userData.id} no existe')
this.data[index] = new User(userData.id, userData.nick, userData.email, userData.password)
return this.data[index]
}

getUserById(userId) {
  const user = this.data.find(u => u.id === userId)
  if (!user) throw new Error("Usuario con id ${userId} no encontrado")
  return user
}

getUserIndexById(userId) {
  const index = this.data.findIndex(u => u.id === userId)
  if (index === -1) throw new Error("Usuario con id ${userId} no encontrado")
  return index
}

getUserByNickName(nick) {
  const user = this.data.find(u => u.nick === nick)
  if (!user) throw new Error("Usuario con nick ${nick} no encontrado")
  return user
}

toString() {
return this.data.map(u => u.toString()).join('\n')
}
}
