import express, { type Request, type Response } from 'express';
import * as yup from 'yup';
import slugify from 'slugify';
import { Not } from 'typeorm';
import { AppDataSource } from '../data-source.js';
import { Products } from '../entity/Products.js';
import { PaginationServices } from '../services/PaginationServices.js';

const router = express.Router();

// listar produtos (com paginação)
router.get("/", async (req: Request, res: Response) => {
    try {
        const repository = AppDataSource.getRepository(Products);
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const result = await PaginationServices.paginate(repository, page, limit, { id: "DESC" },{ productSituation: true, productCategory: true });

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ messagem: "Erro ao listar produtos" });
    }
});

// visualizar um produto (já traz situação e categoria)
router.get("/:id", async (req: Request<{ id: string }>, res: Response) => {
    try {
        const repository = AppDataSource.getRepository(Products);

        const product = await repository.findOne({
            where: { id: parseInt(req.params.id) },
            relations: { productSituation: true, productCategory: true },
        });

        if (!product) {
            res.status(404).json({ messagem: "Produto não encontrado" });
            return;
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ messagem: "Erro ao visualizar produto" });
    }
});

// cadastrar produto
router.post("/", async (req: Request, res: Response) => {
    try {
        // Receber os dados enviados na requisição
        const data = req.body;

        // Validar os dados utilizando o yup
        const schema = yup.object().shape({
            name: yup
                .string()
                .required("O campo nome é obrigatório!")
                .min(3, "O campo nome deve ter no mínimo 3 caracteres!")
                .max(255, "O campo nome deve ter no máximo 255 caracteres!"),

            slug: yup
                .string()
                .required("O campo slug é obrigatório!")
                .min(3, "O campo slug deve ter no mínimo 3 caracteres!")
                .max(255, "O campo slug deve ter no máximo 255 caracteres!"),

            description: yup
                .string()
                .required("O campo descrição é obrigatório!")
                .min(10, "A descrição deve ter pelo menos 10 caracteres!"),

            price: yup
                .number()
                .typeError("O preço deve ser um número!")
                .required("O campo preço é obrigatório!")
                .positive("O preço deve ser um valor positivo!")
                .test(
                    "is-decimal",
                    "O preço deve ter no máximo 2 casas decimais!",
                    (value) => value === undefined || /^\d+(\.\d{1,2})?$/.test(value.toString())
                ),
        });

        // Verificar se os dados passaram pela validação
        await schema.validate(data, { abortEarly: false });

        // Gerar slug automaticamente com base no nome
        data.slug = slugify(data.slug, { lower: true, strict: true });

        // Criar uma instância do repositório de Products
        const productRepository = AppDataSource.getRepository(Products);

        // Recuperar o registro do banco de dados com o valor da coluna slug
        const existingProduct = await productRepository.findOne({
            where: { slug: data.slug },
        });

        // Verificar se já existe um produto com o mesmo slug
        if (existingProduct) {
            res.status(400).json({
                messagem: "Já existe um produto cadastrado com esse slug!",
            });
            return;
        }

        // Criar e salvar o novo produto
        const newProduct = productRepository.create(data);
        await productRepository.save(newProduct);

        res.status(201).json({
            messagem: "Produto cadastrado com sucesso",
            product: newProduct,
        });
    } catch (error) {
        // Erros de validação do yup
        if (error instanceof yup.ValidationError) {
            res.status(400).json({
                messagem: error.errors,
            });
            return;
        }

        console.error("Erro ao cadastrar produto:", error);
        res.status(500).json({ messagem: "Erro ao cadastrar produto" });
    }
});

// atualizar produto
router.put("/:id", async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obter o ID do produto a partir dos parâmetros da requisição
        const { id } = req.params;

        // Receber os dados enviados no corpo da requisição
        const data = req.body;

        // Validar os dados utilizando o yup
        const schema = yup.object().shape({
            name: yup
                .string()
                .required("O campo nome é obrigatório!")
                .min(3, "O campo nome deve ter no mínimo 3 caracteres!")
                .max(255, "O campo nome deve ter no máximo 255 caracteres!"),

            slug: yup
                .string()
                .required("O campo slug é obrigatório!")
                .min(3, "O campo slug deve ter no mínimo 3 caracteres!")
                .max(255, "O campo slug deve ter no máximo 255 caracteres!"),

            description: yup
                .string()
                .required("O campo descrição é obrigatório!")
                .min(10, "A descrição deve ter pelo menos 10 caracteres!"),

            price: yup
                .number()
                .typeError("O preço deve ser um número!")
                .required("O campo preço é obrigatório!")
                .positive("O preço deve ser um valor positivo!")
                .test(
                    "is-decimal",
                    "O preço deve ter no máximo duas casas decimais!",
                    (value) => /^\d+(\.\d{1,2})?$/.test(value?.toString() || "")
                ),

            situation: yup
                .number()
                .typeError("A situação deve ser um número!")
                .required("O campo situação é obrigatório!")
                .integer("O campo situação deve ser um número inteiro!")
                .positive("O campo situação deve ser um valor positivo!"),
        });

        // Verificar se os dados passaram pela validação
        await schema.validate(data, { abortEarly: false });

        // Obter o repositório da entidade Products
        const productRepository = AppDataSource.getRepository(Products);

        // Buscar o produto no banco de dados pelo ID
        const product = await productRepository.findOneBy({ id: parseInt(id) });

        // Verificar se o produto foi encontrado
        if (!product) {
            res.status(404).json({ messagem: "Produto não encontrado!" });
            return;
        }

        // Gerar slug automaticamente
        data.slug = slugify(data.slug, { lower: true, strict: true });

        // Buscar outro produto com o mesmo slug (exclui o próprio registro da busca)
        const existingProduct = await productRepository.findOne({
            where: {
                slug: data.slug,
                id: Not(parseInt(id)),
            },
        });

        // Verificar se já existe um produto com o mesmo slug
        if (existingProduct) {
            res.status(400).json({
                messagem: "Já existe um produto cadastrado com esse slug!",
            });
            return;
        }

        // Atualizar os dados do produto
        productRepository.merge(product, data);

        // Salvar as alterações no banco de dados
        const updatedProduct = await productRepository.save(product);

        res.status(200).json({
            messagem: "Produto atualizado com sucesso",
            product: updatedProduct,
        });
    } catch (error) {
        // Erros de validação do yup
        if (error instanceof yup.ValidationError) {
            res.status(400).json({
                messagem: error.errors,
            });
            return;
        }

        console.error("Erro ao atualizar produto:", error);
        res.status(500).json({ messagem: "Erro ao atualizar produto" });
    }
});

// apagar produto
router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
    try {
        const repository = AppDataSource.getRepository(Products);
        const product = await repository.findOneBy({ id: parseInt(req.params.id) });

        if (!product) {
            res.status(404).json({ messagem: "Produto não encontrado" });
            return;
        }

        await repository.remove(product);

        res.status(200).json({ messagem: "Produto removido com sucesso" });
    } catch (error) {
        res.status(500).json({ messagem: "Erro ao remover produto" });
    }
});

export default router;