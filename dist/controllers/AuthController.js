import express, {} from 'express';
import { AuthService } from '../services/AuthService.js';
import * as yup from 'yup';
import { AppDataSource } from '../data-source.js';
import { Users } from '../entity/Users.js';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();
const router = express.Router();
router.post("/", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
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
    }
    catch (error) {
        res.status(401).json({
            messagem: error.message || "Erro ao realizar login!",
        });
        return;
    }
});
router.post("/recover-password", async (req, res) => {
    try {
        var data = req.body;
        // Validar os dados utilizando o yup
        const schema = yup.object().shape({
            urlRecoverPassword: yup.string().required("A url é obrigatória!"),
            email: yup.string().email("E-mail inválido!").required("O campo e-mail é obrigatório!"),
        });
        // Verificar se os dados passaram pela validação
        await schema.validate(data, { abortEarly: false });
        const userRepository = AppDataSource.getRepository(Users);
        const user = await userRepository.findOneBy({ email: data.email });
        // Verificar se já existe um usuário com o mesmo e-mail
        if (!user) {
            res.status(404).json({
                message: "Usuário não encontrado!",
            });
            return;
        }
        user.recoverPassword = crypto.randomBytes(20).toString("hex");
        await userRepository.save(user);
        // Criar a variável com as credenciais do servidor para enviar e-mail
        const transport = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: Number(process.env.EMAIL_PORT),
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
        var message_content = {
            from: process.env.EMAIL_FROM,
            to: data.email,
            subject: "Recuperar senha",
            text: `Prezando(a) ${user.name} \n\n
     Informamos que a sua solicitação de alteração de senha foi recebida com sucesso.\n\n
     Clique ou copie o link para criar uma nova senha em nosso sistema:
     ${data.urlRecoverPassword}?email=${data.email}&key=${user.recoverPassword}\n\n
      Esta mensagem foi enviada a você pela empresa ${process.env.APP}.\n\n
      Você está recebendo porque está cadastrado no banco de dados da empresa ${process.env.APP}.
      Nenhum e-mail enviado pela empresa ${process.env.APP} tem arquivos anexados ou solicita
      o preenchimento de senhas e informações cadastrais.\n\n`,
            // Conteúdo do e-mail somente texto, // plain-text body
            html: `Prezado(a) ${user.name} <br><br>
     Informamos que a sua solicitação de alteração de senha foi recebida com sucesso.<br><br>
     Clique no link para criar uma nova senha em nosso sistema:
     <a href='${data.urlRecoverPassword}?email=${data.email}&key=${user.recoverPassword}'>${data.urlRecoverPassword}?email=${data.email}&key=${user.recoverPassword}</a><br><br>
     Esta mensagem foi enviada a você pela empresa ${process.env.APP}.<br><br>Você está recebendo porque está cadastrado no banco de dados da empresa ${process.env.APP}.
      Nenhum e-mail enviado pela empresa ${process.env.APP} tem arquivos anexados ou solicita o preenchimento de senhas e informações cadastrais.<br><br>`, // Conteúdo do e-mail em HTML, // HTML body
        };
        transport.sendMail(message_content, function (err) {
            if (err) {
                console.log("Erro ao enviar e-mail: " + err);
                res.status(200).json({
                    message: "Email nao enviado, tente novamente ou contate ${process.env.EMAIL_ADM}",
                });
                return;
            }
            else {
                res.status(200).json({
                    message: "Email enviado com sucesso! Verifique sua caixa de entrada !",
                    urlRecoverPassword: `${data.urlRecoverPassword}?email=${data.email}&key=${user.recoverPassword}`,
                    key: user.recoverPassword,
                });
                return;
            }
        });
        res.status(201).json({
            message: "Gerado o link para recuperar a senha!",
            urlRecoverPassword: `${data.urlRecoverPassword}?email=${data.email}&key=${user.recoverPassword}`,
            key: user.recoverPassword,
        });
    }
    catch (error) {
        // Retornar erro em caso de falha
        if (error instanceof yup.ValidationError) {
            // Retornar erros de validação
            res.status(400).json({
                message: error.errors
            });
            return;
        }
        // Retornar erro em caso de falha
        res.status(500).json({
            message: "Erro ao editar a senha do usuário!",
        });
    }
});
export default router;
//# sourceMappingURL=AuthController.js.map