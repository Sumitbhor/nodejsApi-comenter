var userRepo=require('../repositories/usersRepository');
exports.addUsers=(firstname, lastname,contactNo,email,password,result)=>{
    userRepo.addUsers(firstname, lastname,contactNo,email,password,result);
};
exports.getAllUsers=(result)=>{
    userRepo.getAllUsers(result);
};

exports.updateUser=(id,firstname, lastname,contactNo,email,password,result)=>{
    userRepo.updateUser(id,firstname, lastname,contactNo,email,password,result);
};

exports.deleteUser=(id,result)=>{
    userRepo.deleteUser(id,result);
}