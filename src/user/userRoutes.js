const router=require('express').Router();
const userController=require("./userController")
router.post("/add",userController.addUser);
router.get("/all-users",userController.allUsers);
router.get('/findUser/:id',userController.aUser);
router.delete('/delUser/:id',userController.deleteUser);
router.put('/editUser/:id',userController.updateUser);
module.exports=router;