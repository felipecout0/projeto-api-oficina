import express from "express";
import { AppDataSource } from "../data-source.js";
import { ProductSituation } from "../entity/ProductSituation.js";
import { PaginationService } from "../services/PaginationService.js";
import * as yup from 'yup';
import { Not } from "typeorm";
import verificarToken from "../middlewares/authMiddleware.js";
const router = express.Router();
//cadastar
router.post("/status-servico", async (req, res) => {
    try {
        const data = req.body;
        const schema = yup.object().shape({
            name: yup.string()
                .required("O campo nome e obrigatorio!")
                .min(5, "Campo nome deve ter no minimo 5 caracteres, ex: ATIVO, INATIVO ETC...!")
        });
        await schema.validate(data, { abortEarly: false });
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const existeserviçoSituacao = await productSituationRepository.findOne({
            where: { name: data.name }
        });
        if (existeserviçoSituacao) {
            res.status(400).json({
                messagem: "Já existe uma status de serviço cadastrada com esse nome!"
            });
            return;
        }
        const newProductSituation = productSituationRepository.create(data);
        await productSituationRepository.save(newProductSituation);
        res.status(201).json({
            messagem: "Status do serviço cadastrada com sucesso!",
            productSituation: newProductSituation,
        });
    }
    catch (error) {
        if (error instanceof yup.ValidationError) {
            res.status(400).json({
                messagem: error.errors
            });
            return;
        }
        res.status(500).json({
            messagem: "Error ao cadastradar status do serviço!"
        });
    }
});
//listar
router.get("/status-servico", async (req, res) => {
    try {
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.find();
        //paginação
        // Receber o numero da página e definir página 1 como padrão
        const page = Number(req.query.page) || 1;
        //Definir o limite de registro por páginas
        const limite = Number(req.query.limite) || 10;
        const result = await PaginationService.paginate(productSituationRepository, page, limite, { id: "DESC" });
        res.status(200).json(result);
        return;
        //fim paginação
        res.status(200).json(productSituation);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Error ao listar status de serviços!"
        });
        return;
    }
});
//listar por id
router.get("/status-servico/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.findOneBy({ id });
        if (!productSituation) {
            return res.status(404).json({
                messagem: "Id da situaçao do serviço não encontrado!"
            });
        }
        res.status(200).json(productSituation);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Erro ao buscar a status do serviço pelo ID informado!"
        });
        return;
    }
});
//atualizar
router.put("/status-servico/:id", verificarToken, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.findOneBy({ id });
        if (!productSituation) {
            return res.status(404).json({
                messagem: "Id da status do serviço não encontrado!",
            });
        }
        const { name } = req.body;
        const schema = yup.object().shape({
            name: yup
                .string()
                .required("O campo nome é obrigatório!")
                .min(5, "Campo nome deve ter no mínimo 5 caracteres, ex: ATIVO, INATIVO etc...!"),
        });
        await schema.validate({ name }, { abortEarly: false });
        const existeSituation = await productSituationRepository.findOne({
            where: {
                name,
                id: Not(id),
            },
        });
        if (existeSituation) {
            return res.status(400).json({
                messagem: "Já existe uma status de serviço cadastrada com esse nome!",
            });
        }
        productSituationRepository.merge(productSituation, {
            name,
        });
        const update = await productSituationRepository.save(productSituation);
        return res.status(200).json({
            messagem: "Status do serviço atualizada com sucesso!",
            productSituation: update,
        });
    }
    catch (error) {
        if (error instanceof yup.ValidationError) {
            res.status(404).json({
                messagem: error.errors
            });
            return;
        }
        return res.status(500).json({
            messagem: "Erro ao atualizar a status do serviço!",
        });
    }
});
//deletar
router.delete("/status-servico/:id", verificarToken, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.findOneBy({ id });
        if (!productSituation) {
            return res.status(404).json({
                messagem: "Id da situaçao do serviço não encontrado!"
            });
        }
        await productSituationRepository.remove(productSituation);
        res.status(200).json({
            messagem: "Status do serviço removida com sucesso!"
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Erro ao remover a status do serviço!"
        });
        return;
    }
});
export default router;
//# sourceMappingURL=ProductSituationControlller.js.map