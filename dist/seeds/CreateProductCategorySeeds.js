import { DataSource } from "typeorm";
import { ProductCategory } from "../entity/ProductCategory.js";
export default class CreateProductCategorySeeds {
    async run(dataSourse) {
        console.log("Iniciando seed de categorias para AutoCenter Oficina...");
        const categoryRepository = dataSourse.getRepository(ProductCategory);
        const existingCount = await categoryRepository.count();
        if (existingCount) {
            console.log("Categorias já encontradas. Seed não executado novamente.");
            return;
        }
        const category = [
            { name: "Manutenção Preventiva" },
            { name: "Diagnóstico Automotivo" },
            { name: "Serviços de Freio" }
        ];
        await categoryRepository.save(category);
        console.log("Seed finalizado: categorias de AutoCenter Oficina cadastradas.");
    }
}
//# sourceMappingURL=CreateProductCategorySeeds.js.map