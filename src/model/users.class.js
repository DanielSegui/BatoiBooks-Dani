import User from './user.class.js'
import { getDBUsers, addDBUser, removeDBUser, changeDBUser, changeDBUserPassword } from '../services/api.js'

export default class Users {
  constructor() {
    this.data = []
  }

  async populate() {
    const users = await getDBUsers()
    this.data = users.map(item => new User(item.id, item.nick, item.email, item.password))
  }

  async addUser(user) {
    const addedUser = await addDBUser(user)
    const newUser = new User(addedUser.id, addedUser.nick, addedUser.email, addedUser.password)
    this.data.push(newUser)
    return newUser
  }

  async removeUser(userId) {
    await removeDBUser(userId)
    const index = this.getUserIndexById(userId)
    this.data.splice(index, 1)
  }

  async changeUser(user) {
    const updatedUser = await changeDBUser(user)
    const index = this.getUserIndexById(user.id)
    const modifiedUser = new User(updatedUser.id, updatedUser.nick, updatedUser.email, updatedUser.password)
    this.data.splice(index, 1, modifiedUser)
    return modifiedUser
  }

  async changeUserPassword(userId, newPassword) {
    const updatedUser = await changeDBUserPassword(userId, newPassword)
    const index = this.getUserIndexById(userId)
    this.data[index].password = updatedUser.password
    return this.data[index]
  }

  toString() {
    let text = `Users: ${this.data.length}`
    this.data.forEach(item => text += `\n${item.toString()}`)
    return text
  }

  getUserById(userId) {
    const user = this.data.find(item => item.id === userId)
    if (!user) throw new Error(`No existe el usuario con id ${userId}`)
    return user
  }

  getUserIndexById(userId) {
    const index = this.data.findIndex(item => item.id === userId)
    if (index === -1) throw new Error(`No existe el usuario con id ${userId}`)
    return index
  }

  getUserByNickName(nick) {
    const user = this.data.find(item => item.nick === nick)
    if (!user) throw new Error(`No existe el usuario con nick ${nick}`)
    return user
  }
}
