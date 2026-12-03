import { type Request, type Response, type NextFunction } from "express";
interface AuthRequest extends Request {
    user?: {
        id: number;
    };
}
/**
 * Middleware para validar o token de autenticação JWT
 * @param req - Objeto da requisição
 * @param res - Objeto da resposta
 * @param next - Função para passar o controle para o próximo middleware
 */
export declare function verifyToken(req: AuthRequest, res: Response, next: NextFunction): void;
export {};
//# sourceMappingURL=AuthMiddleware.d.ts.map