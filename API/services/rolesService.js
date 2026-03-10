var roleRepo=require('../repositories/rolesRepository');

exports.addRoles=(roleName,description,result)=>{
    roleRepo.addRoles(roleName,description,result);
};

exports.getAllRoles=(result)=>{
    roleRepo.getAllRoles(result);
};

exports.updateRole=(id,roleName,description,result)=>{
    roleRepo.updateRole(id,roleName,description,result);
};

exports.deleteRole=(id,result)=>{
    roleRepo.deleteRole(id,result);
};