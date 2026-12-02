import { TableColumn } from "typeorm";
export class AddSlugToProducts1796173817902 {
    async up(queryRunner) {
        await queryRunner.addColumn('products', new TableColumn({
            name: "slug",
            type: "varchar",
            isUnique: true,
            isNullable: false,
        }));
        // Ajustar a ordem da coluna
        await queryRunner.query(`ALTER TABLE products MODIFY COLUMN slug varchar(255) AFTER name`);
    }
    async down(queryRunner) {
        await queryRunner.dropColumn("products", "slug");
    }
}
//# sourceMappingURL=1796173817902-AddSlugToProducts.js.map