const userService = require('../service/userService');
const { ValidationError } = require('sequelize');

async function createUser(req,res){
    const { firstName, lastName, email,mobileNumber } = req.body;
    try{
        console.log(`[UserController] Creating user: ${firstName} ${lastName} ${email} ${mobileNumber}`);
        const user = await userService.createUser({ firstName, lastName, email,mobileNumber });
        res.status(201).json(user);
    }catch(error){
        if (error instanceof ValidationError) {
            const messages = error.errors.map(err => err.message);
            return res.status(400).json({ errors: messages });
          }
      
        res.status(500).json({ error: error.message });
      
    }
}

async function getAllUsers(req,res){
    try{
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

async function getUserByMobileNumber(req,res){
    const { mobileNumber } = req.params;
    try{
        const user = await userService.getUserByMobileNumber({ mobileNumber });
        res.status(200).json(user);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

async function search(req,res){
    const { lastName,mobileNumber } = req.params;
    console.log(`[UserController] Searching users: ${lastName} ${mobileNumber}`);
    
    try{    
    const users = await userService.search({ lastName,mobileNumber });
    res.status(200).json(users);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}


module.exports = {
    createUser,getAllUsers,getUserByMobileNumber,search
}