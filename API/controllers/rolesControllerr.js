var rolesService=require('../services/rolesService');
exports.addRoles=(request,response)=>{
    const{roleName,description}=request.body;
    rolesService.addRoles(roleName,description,(err,result)=>{
        if(err){
            return response.status(500).json({message:"Error adding role"});
        }
        return response.status(201).json({message:"Role added successfully"});
    });
};

exports.getAllRoles=(request,response)=>{
    rolesService.getAllRoles((err,result)=>{
        if(err){
            return response.status(500).json({message:"Error fetching roles"});
        }
        return response.status(200).json(result);
    });
};

exports.updateRole=(request,response)=>{

    const id=request.params.id;
    const{roleName,description}=request.body;
    rolesService.updateRole(id,roleName,description,(err,result)=>{
        if(err){
            return response.status(500).json({message:"Error updating role"});
        }

        return response.status(200).json({message:"Role updated successfully"});
    });
};

exports.deleteRole=(request,response)=>{
    const id=request.params.id;
    rolesService.deleteRole(id,(err,result)=>{
        if(err){
            return response.status(500).json({message:"Error deleting role"});
        }       
        return response.status(200).json({message:"Role deleted successfully"});
    });
};
