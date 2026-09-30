import express from "express";
import { connection } from "./connect.js";
const app = express();

app.use(express.json());
app.use(express.static("public"));

// Listar os usuários
app.get("/api/test", async (request, response) => {
  try {
    const sql = await connection.query(`SELECT id, nome, email, dataInclusao 
        FROM usuarios
        ORDER BY id
        `
    );

    if ( sql ) {
      return response.json(sql);
    }
  } catch (err) {
    console.error("Erro: ", err);
  }
});

// Criar um novo usuário
app.post("/api/users", async (request, response) => {
  const { nome, email, senha } = request.body;

  try {
    /* Caso os campos não forem preenchidos */
    if ( !nome || !email || !senha ) {
      return response.status(400).json({
        mensagem: "Preencha nome, e-mail e senha",
      });
    }

    const sql = await connection.query(
      `
        INSERT INTO usuarios (nome, email, senha)
        VALUES (?, ?, ?)
    `,
      [nome, email, senha],
    );

    if( sql ){
        return response.status(201).json({
            mensagem: "Usuário cadastrado com sucesso"
        });
    }
  } catch ( err ) {
    console.error("Erro: ", err);
  }
});

// Realizar autentiação de LOGIN
app.post("/api/login", async(request, response) => {
    const { email, senha } = request.body;
    try{
        if( !email || !senha ){
            return response.status(400).json({
                mensagem: "Informe e-mail e senha"
            });
        }

        const sql = await connection.query(`
            SELECT id, nome, senha
            FROM usuarios
            WHERE email = ? AND senha = ?
        `, [ email, senha ]);

        if(sql){
            return response.json({
                mensagem: "Login realizado com sucesso"
            });
        }
    } catch( err ) {
        console.error("Erro: ", err);
    }
});

app.listen(3000, () => {
  console.log("Servidor em http://localhost:3000");
});
