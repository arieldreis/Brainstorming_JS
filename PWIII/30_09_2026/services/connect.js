import MySql from "mysql2/promise";

export const connection = MySql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "sistema_login"
});