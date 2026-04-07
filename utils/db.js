const mysql = require("mysql2");
export const mysqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "u6709479_csc350",
  port: "3307",
});
