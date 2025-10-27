const { User } = require('../db/models');

async function createUser({ firstName, lastName, email,mobileNumber }) {
  try {
    console.log(`[UserService] Creating user: ${firstName} ${lastName} ${email} ${mobileNumber}`);
    const user =  User.create({ firstName, lastName, email,mobileNumber });
    console.log(`[UserService] User created: ${user}`);
    const user2 = User.create({ firstName, lastName, email,mobileNumber });
    console.log(`[UserService] ✅ User created successfully: ID=${user.id}`);
    return user;
  } catch (error) {
    console.error(`[UserService] Failed to create user (${email}):`, error.message);
    throw error;
  }
}


async function getAllUsers(){
  try{
    const users = await User.findAll();
    return users;
  }catch(error){
    console.error(`[UserService] Failed to get all users:`, error.message);
    throw error;
  }
}

async function getUserByMobileNumber({mobileNumber}){
  try{
    const user = await User.findOne({ where: {mobileNumber} });
    return user;
  }catch(error){
    console.error(`[UserService] Failed to get user by mobile number:`, error.message);
    throw error;
  }
}

async function search({lastName,mobileNumber}){
  console.log(`[UserService] Searching users: ${lastName} ${mobileNumber}`);
  if (!mobileNumber && !lastName) return [];
  const conditions = [];

  try{
    if (mobileNumber) {
      conditions.push({ mobileNumber });
    }

    if (lastName) {
      conditions.push({ lastName: lastName });
    }

    const users = await User.findAll({
      where: {
        [Op.or]: conditions
      }
    });

  return users;
    
  }catch(error){
    console.error(`[UserService] Failed to search users by name:`, error.message);
    throw error;
  }
}

module.exports = { createUser,getAllUsers,getUserByMobileNumber,search};
