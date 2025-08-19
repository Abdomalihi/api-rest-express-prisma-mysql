const {PrismaClient} = require('../generated/prisma')
const prisma = new PrismaClient()

function getAllUsers() {
  return prisma.user.findMany()
}

function getUser(id) {
  return prisma.user.findUnique({where: {id}})
}

function getUserByEmail(email) {
  return prisma.user.findUnique({where: {email}})
}

function addUser(user) {
  return prisma.user.create({data: user})
}

function deleteUser(id) {
  return prisma.user.delete({where: {id}})
}

function updateUser(user) {
  return prisma.user.update({
    where: {id: user.id}, 
    data: user
  })
}

module.exports = {
  getAllUsers,
  getUser,
  getUserByEmail,
  addUser,
  deleteUser,
  updateUser
}