// Importar o Express para definir os tipos de `Request` e `Response`
import express from "express";
import { type Request, type Response, type NextFunction } from "express";
// Importar a biblioteca JWT para manipular tokens
import jwt from "jsonwebtoken";
// Importar a biblioteca variáveis de ambiente
import dotenv from "dotenv";
// Carregar variáveis do arquivo .env
dotenv.config();
import { AppDataSource } from '../data-source.js';
import { Users } from '../entity/Users.js';
import * as yup from 'yup';

const router = express.Router();

interface AuthRequest extends Request {
    user?: { id: number }; // Adiciona a propriedade user ao tipo Request
}

/**
 * Middleware para validar o token de autenticação JWT
 * @param req - Objeto da requisição    
 * @param res - Objeto da resposta
 * @param next - Função para passar o controle para o próximo middleware
 */

export function verifyToken(req: AuthRequest, res: Response, next: NextFunction): void {


    // Obter o token do cabeçalho da requisição
    const authHeader = req.headers.authorization;

   // Verificar se o cabeçalho contém um token
   if(!authHeader){
    res.status(401).json({
            messagem: "Token inválido ou expirado",
        });
        return;
   }

   const [bearer, token] = authHeader.split(" ");

   // Separar o token do prefixo "Bearer"

   // Verificar se o token foi fornecido corretamente
if (!token || bearer?.toLocaleLowerCase() !== "bearer") {
        res.status(401).json({
            messagem: "Token inválido!",
        });
        return;
    
    }

   try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: number };

    // Adicionar o ID do usuário decodificado à requisição
    req.user = { id: decoded.id };

    next(); // Passar o controle para o próximo middleware ou rota
    

   }catch (error) {
        res.status(401).json({
            messagem: "Token inválido ou expirado",
        });
        return;
    }


}

