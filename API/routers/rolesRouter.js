const express = require('express');
const router = express.Router();
var roleController=require('../controllers/rolesControllerr');
router.post('/addroles',roleController.addRoles);
router.get('/getallroles',roleController.getAllRoles);
router.put('/updaterole/:id',roleController.updateRole);
router.delete('/deleterole/:id',roleController.deleteRole);
module.exports=router;