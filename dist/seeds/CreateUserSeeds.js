import { DataSource } from "typeorm";
import { User } from "../entity/User.js";
import { Situation } from "../entity/Situation.js";
import bcrypt from "bcryptjs";
export default class CreateUserSeeds {
    async run(dataSource) {
        console.log("Iniciando seed de usuários para AutoCenter Oficina...");
        const userRepository = dataSource.getRepository(User);
        const situationRepository = dataSource.getRepository(Situation);
        const existingCount = await userRepository.count();
        if (existingCount > 0) {
            console.log("Usuários já encontrados. Seed não executado novamente.");
            return;
        }
        const ativo = await situationRepository.findOne({
            where: { nameSituation: "Ativo" },
        });
        const inativo = await situationRepository.findOne({
            where: { nameSituation: "Inativo" },
        });
        if (!ativo || !inativo) {
            console.log("Status necessários não encontrados. Execute o seed de Situation primeiro.");
            return;
        }
        const users = [
            {
                name: "Rafael Moura",
                email: "rafael.moura@autocenter.com",
                password: await bcrypt.hash("123458", 10),
                recoverPassword: null,
                situation: ativo,
            },
            {
                name: "Beatriz Lima",
                email: "beatriz.lima@autocenter.com",
                password: await bcrypt.hash("123457", 10),
                recoverPassword: null,
                situation: inativo,
            },
        ];
        await userRepository.save(users);
        console.log("Seed finalizado: usuários de AutoCenter Oficina cadastrados.");
    }
}
//# sourceMappingURL=CreateUserSeeds.js.map