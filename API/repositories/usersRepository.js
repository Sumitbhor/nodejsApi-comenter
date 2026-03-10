var connection = require('../config/db');    
exports.addUsers=(firstname, lastname,contactNo,email,password,result)=>{
    var sql = "INSERT INTO users(first_name,last_name,contact,email,password_hash) values (?,?,?,?,?)";
    connection.query(sql, [firstname, lastname,contactNo,email,password],result);
};
exports.getAllUsers=(result)=>{
    var sql = "SELECT * FROM users";
    connection.query(sql, result);
};

exports.updateUser=(id,firstname, lastname,contactNo,email,password,result)=>{
    var sql = "UPDATE users SET first_name=?,last_name=?,contact=?,email=?,password_hash=? WHERE user_id=?";
    connection.query(sql, [firstname, lastname,contactNo,email,password,id],result);
};
exports.deleteUser=(id,result)=>{
    var sql = "DELETE FROM users WHERE user_id=?";
    connection.query(sql, [id],result);
};
