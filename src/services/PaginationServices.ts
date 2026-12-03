import { Repository, type ObjectLiteral, type FindOptionsOrder, type FindOptionsRelations } from "typeorm";

interface PaginationResult<T> {
    error: boolean;
    data: T[];
    currentPage: number;
    lastPage: number;
    totalRecords: number;
}

export class PaginationServices {
    static async paginate<T extends ObjectLiteral>(
        repository: Repository<T>,
        page: number = 1,
        limit: number = 10,
        order: FindOptionsOrder<T> = {},
        relations?: FindOptionsRelations<T>,
    ): Promise<PaginationResult<T>> {

        const totalRecords = await repository.count();

        const lastPage = Math.ceil(totalRecords / limit);

        if (page > lastPage && lastPage > 0) {
            throw new Error(`Página inválida. O total de páginas é ${lastPage}`);
        }

        const offset = (page - 1) * limit;

        const data = await repository.find({
            skip: offset,
            take: limit,
            order,
            // Só inclui "relations" quando ele for informado (exactOptionalPropertyTypes)
            ...(relations ? { relations } : {}),
        });

        return {
            error: false,
            data,
            currentPage: page,
            lastPage,
            totalRecords,
        };
    }}
