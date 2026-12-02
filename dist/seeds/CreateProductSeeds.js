// Importar a conexão com banco de dados
import { DataSource } from "typeorm";
// Importar as entidades
import { Products } from "../entity/Products.js";
import { ProductSituations } from "../entity/ProductSituations.js";
import { ProductCategories } from "../entity/ProductCategories.js";
export default class CreateProductsSeed {
    async run(dataSource) {
        console.log("Iniciando o seed para a tabela 'products'...");
        // Obter o repositório das entidades Products, ProductSituations e ProductCategories
        const productRepository = dataSource.getRepository(Products);
        const productSituationRepository = dataSource.getRepository(ProductSituations);
        const productCategoryRepository = dataSource.getRepository(ProductCategories);
        // Verifica se já existem registros na tabela
        const existingCount = await productRepository.count();
        if (existingCount > 0) {
            console.log("A tabela 'products' já possui dados. Nenhuma alteração foi realizada!");
            return;
        }
        // Buscar a situação no banco de dados
        const situation = await productSituationRepository.findOne({ where: { id: 1 } });
        // Verificar se encontrou a situação no banco de dados
        if (!situation) {
            console.error("Erro: Nenhuma situação encontrada com ID 1. Verifique se a tabela 'product_situations' foi populada!");
            return;
        }
        // Buscar a categoria no banco de dados
        const category = await productCategoryRepository.findOne({ where: { id: 1 } });
        // Verificar se encontrou a categoria no banco de dados
        if (!category) {
            console.error("Erro: Nenhuma categoria encontrada com ID 1. Verifique se a tabela 'product_categories' foi populada!");
            return;
        }
        // Criar os produtos com a referência correta à situação e à categoria
        // Criar os produtos como instâncias da entidade Products
        const products = [
            Object.assign(new Products(), {
                id: 1,
                name: "Smartphone Galaxy 128GB",
                slug: "smartphone-galaxy-128gb",
                description: "Smartphone com tela AMOLED de 6.5 polegadas, câmera tripla e 128GB de armazenamento.",
                price: 1899.9,
                productSituation: situation,
                productCategory: category,
            }),
            Object.assign(new Products(), {
                id: 2,
                name: "Notebook Ultrafino 15.6",
                slug: "notebook-ultrafino-15-6",
                description: "Notebook com processador de última geração, 16GB de RAM e SSD de 512GB.",
                price: 3799,
                productSituation: situation,
                productCategory: category,
            }),
            Object.assign(new Products(), {
                id: 3,
                name: "Fone de Ouvido Bluetooth",
                slug: "fone-de-ouvido-bluetooth",
                description: "Fone sem fio com cancelamento de ruído e bateria de longa duração.",
                price: 199.5,
                productSituation: situation,
                productCategory: category,
            }),
            Object.assign(new Products(), {
                id: 4,
                name: "Smart TV 50 4K",
                slug: "smart-tv-50-4k",
                description: "Smart TV 4K de 50 polegadas com HDR, Wi-Fi e aplicativos de streaming integrados.",
                price: 2299.99,
                productSituation: situation,
                productCategory: category,
            }),
            Object.assign(new Products(), {
                id: 5,
                name: "Smartwatch Fitness",
                slug: "smartwatch-fitness",
                description: "Relógio inteligente com monitor de batimentos, GPS e resistência à água.",
                price: 449.9,
                productSituation: situation,
                productCategory: category,
            }),
        ];
        // Salvar todos os produtos no banco de dados
        await productRepository.save(products);
        console.log(`Seed da tabela 'products' concluído! ${products.length} registros inseridos.`);
    }
}
//# sourceMappingURL=CreateProductSeeds.js.map