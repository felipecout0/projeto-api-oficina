import { DataSource } from "typeorm";
import { Product } from "../entity/Product.js";
import { ProductSituation } from "../entity/ProductSituation.js";
import { ProductCategory } from "../entity/ProductCategory.js";
export default class CreateProductSeeds {
    async run(dataSourse) {
        console.log("Iniciando seed de itens para AutoCenter Oficina...");
        const productRepository = dataSourse.getRepository(Product);
        const situationRepository = dataSourse.getRepository(ProductSituation);
        const categoryRepository = dataSourse.getRepository(ProductCategory);
        const existingCount = await productRepository.count();
        if (existingCount) {
            console.log("Itens já encontrados. Seed não executado novamente.");
            return;
        }
        const getCategory = async (name) => {
            const category = await categoryRepository.findOne({ where: { name } });
            if (!category)
                throw new Error(`Categoria ${name} não encontrada.`);
            return category;
        };
        const getSituation = async (name) => {
            const situation = await situationRepository.findOne({ where: { name } });
            if (!situation)
                throw new Error(`Status ${name} não encontrado.`);
            return situation;
        };
        const product = [
            {
                name: "Troca de Óleo Completa",
                slug: "troca-de-oleo-completa",
                description: "Substituição de óleo, filtro e checklist básico do veículo.",
                price: 220.00,
                productCategory: await getCategory("Manutenção Preventiva"),
                productSituation: await getSituation("Ativo")
            },
            {
                name: "Scanner Eletrônico",
                slug: "scanner-eletronico",
                description: "Diagnóstico com leitura de falhas e análise dos módulos do veículo.",
                price: 150.00,
                productCategory: await getCategory("Diagnóstico Automotivo"),
                productSituation: await getSituation("Ativo")
            },
            {
                name: "Revisão do Sistema de Freios",
                slug: "revisao-sistema-freios",
                description: "Inspeção de pastilhas, discos, fluido e regulagem geral.",
                price: 340.00,
                productCategory: await getCategory("Serviços de Freio"),
                productSituation: await getSituation("Pendente")
            }
        ];
        await productRepository.save(product);
        console.log("Seed finalizado: itens de AutoCenter Oficina cadastrados.");
    }
}
//# sourceMappingURL=CreateProductSeeds.js.map