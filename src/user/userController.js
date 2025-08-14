const { nanoid } = require('nanoid');
const{db}=require('../../db/connect')
const addUser=async(req,res)=>{
    try{
     const{name,username,email,address}=req.body;
     const users=db.data.users
     if(!name || !username || !email || !address){
        return res.status(400).json({message:"All fields are required"})
     }
     const newUser={
        id:Date.now(),
        name,
        username,
        email,
        address
     }
     users.push(newUser);
     await db.write();
      return res.status(200).json({message:"User has been added successsfully"})
    }
    catch(error){
      console.log(error);
    }
}

//get all users
const allUsers=async(req,res)=>{
    try{
        await db.read();
        const users=db.data.users || [];
        return res.status(200).json({
            success:true,
            message:"Users fetched successfully",
            data:users
        })
    }
    catch(error){
         return res.status(500).json({
            success:false,
            message:"Server side error",
            error:error.message
        })
    }
}

//get single user
const aUser=async(req,res)=>{
    try{
        const id=Number(req.params.id);
       await db.read();
        const users=db.data.users;
       const findUser=users.find(user=>
        user.id===id
       )
       if(!findUser){
return res.status(400).json({
    message:"User not found"
})
       }
       return res.status(200).json({
            success:true,
            message:"User fetched successfully",
            data:findUser
        })
    }
    catch(error){
         return res.status(500).json({
            success:false,
            message:"Server side error",
            error:error.message
        })
    }
}

//delete user
const deleteUser = async (req, res) => {
  try {
    const id  = Number(req.params.id);
    await db.read();

    const users = db.data.users;

  
    const userExists = users.find(user => user.id === id);
    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

   
    db.data.users = users.filter(user => user.id !== id);
    await db.write();

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    
    return res.status(500).json({
      success: false,
      message: "Server side error",
      error: error.message,
    });
  }
};


//update user
const updateUser = async (req, res) => {
  try {
    const id  = Number(req.params.id);
    const { name, username, email, address } = req.body;

    await db.read();
    const user = db.data.users.find(user => user.id == id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

   
    if (name) user.name = name;
    if (username) user.username = username;
    if (email) user.email = email;
    if (address) user.address = address;

    await db.write();

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
module.exports={
    addUser,
    allUsers,
    aUser, 
    deleteUser,
    updateUser
}