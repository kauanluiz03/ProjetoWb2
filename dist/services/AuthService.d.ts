export declare class AuthService {
    private userRepository;
    /**
 * Método para autenticar um usuário com e-mail e senha
 * @param email - E-mail do usuário
 * @param password - Senha do usuário
 * @returns Dados do usuário autenticado e token de acesso
 * @throws Erro caso as credenciais sejam inválidas
 */
    login(email: string, password: string): Promise<{
        id: number;
        name: string;
        email: string;
        token: string;
    }>;
}
//# sourceMappingURL=AuthService.d.ts.map