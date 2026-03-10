const express = require('express');
const router = express.Router();
var userController=require('../controllers/userController');
router.post('/addusers',userController.addUsers);
router.get('/getallusers',userController.getAllUsers);
router.put('/updateuser/:id',userController.updateUser);
router.delete('/deleteuser/:id',userController.deleteUser);
module.exports=router;