import { AppDataSource } from "./data-source.js";
import CreateSituationSeeds from "./seeds/CreateSituationSeeds.js";
import CreateProductSituationsSeeds from "./seeds/CreateProductsSituationSeeds.js";
import CreateProductCategoriesSeeds from "./seeds/CreateProductCategorySeeds.js";
import CreateUsersseed from "./seeds/CreateUsersSeeds.js";
import CreateProductsSeeds from "./seeds/CreateProductSeeds.js";
const runSeeds = async () => {
    console.log("conectando ao banco de dados...");
    await AppDataSource.initialize();
    console.log("conexão estabelecida com sucesso!");
    try {
        //cria as instancia das classes de seeds
        const situationSeeds = new CreateSituationSeeds();
        const userSeed = new CreateUsersseed();
        const productSituationSeeds = new CreateProductSituationsSeeds();
        const productCategorySeeds = new CreateProductCategoriesSeeds();
        const productSeeds = new CreateProductsSeeds();
        //executa os seeds
        await situationSeeds.run(AppDataSource);
        await userSeed.run(AppDataSource);
        await productSituationSeeds.run(AppDataSource);
        await productCategorySeeds.run(AppDataSource);
        await productSeeds.run(AppDataSource);
    }
    catch (error) {
        console.error("Erro ao executar as seeds:", error);
    }
    finally {
        await AppDataSource.destroy();
        console.log("conexão encerrada com sucesso!");
    }
};
runSeeds();
//# sourceMappingURL=run-seeds.js.map