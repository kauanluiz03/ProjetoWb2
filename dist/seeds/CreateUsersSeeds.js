// Importar a conexão com banco de dados
import { DataSource } from "typeorm";
// Importar a entidade
import { Users } from "../entity/Users.js";
import { Situations } from "../entity/Situations.js";
import bcrypt from "bcryptjs";
export default class CreateUsersseed {
    async run(dataSource) {
        console.log("Iniciando a criação de seeds para a tabela 'users'...");
        const userRepository = dataSource.getRepository(Users);
        const situationRepository = dataSource.getRepository(Situations);
        // Verifica se já existem registros na tabela
        const existingCount = await userRepository.count();
        if (existingCount > 0) {
            console.log("A tabela 'users' já possui dados. Nenhuma alteração foi realizada!");
            return;
        }
        const situation = await situationRepository.findOne({ where: { id: 1 } });
        if (!situation) {
            console.error("Situação com ID 1 não encontrada. Certifique-se de que a tabela 'situations' possui registros.");
            return;
        }
        const users = [
            { id: 1,
                name: "Adriano Baião",
                email: "baiao@baiao.com.br",
                password: await bcrypt.hash("123456", 10),
                situation: situation
            },
            { id: 2,
                name: "Aurora",
                email: "aurora@baiao.com.br",
                password: await bcrypt.hash("654321", 10),
                situation: situation
            }
        ];
        await userRepository.save(users);
        console.log("Seeds criados com sucesso!");
    }
}
//# sourceMappingURL=CreateUsersSeeds.js.map