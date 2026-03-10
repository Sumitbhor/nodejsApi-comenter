var connection = require('../config/db');
exports.addRoles=(roleName,description,result)=>{
    var sql = "INSERT INTO roles(role_name,description) values (?,?)";
    connection.query(sql, [roleName,description],result);
}
exports.getAllRoles=(result)=>{
    var sql = "SELECT * FROM roles";
    connection.query(sql, result);
}
exports.updateRole=(id,roleName,description,result)=>{
    var sql = "UPDATE roles SET role_name=?,description=? WHERE role_id=?";
    connection.query(sql, [roleName,description,id],result);
}
exports.deleteRole=(id,result)=>{
    var sql = "DELETE FROM roles WHERE role_id=?";
    connection.query(sql, [id],result);
}