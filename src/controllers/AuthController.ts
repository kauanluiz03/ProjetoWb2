import express, {type Request, type Response}   from 'express'; 
import { AuthService } from '../services/AuthService.js';

const router = express.Router();

    
router.post("/", async (req: Request, res: Response) => {
    try {
          const {email, password} = req.body;

          if(!email || !password){
            res.status(400).json({
                messagem: "E-mail e senha são obrigatórios!",
            });
            return;
          }

          const authService = new AuthService();
          const userData = await authService.login(email, password);

        res.status(200).json({
            messagem: "Login realizado com sucesso!",
            user: userData
        });
        return;

    }catch(error : any){
        res.status(401).json({
            messagem: error.message || "Erro ao realizar login!",
        });
        return;
    }
});

export default router;