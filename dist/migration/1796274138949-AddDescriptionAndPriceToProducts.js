import {} from "typeorm";
export class AddDescriptionAndPriceToProducts1796274138949 {
    async up(queryRunner) {
        await queryRunner.query("ALTER TABLE products ADD COLUMN description LONGTEXT NOT NULL AFTER slug");
        await queryRunner.query("ALTER TABLE products ADD COLUMN price DECIMAL(10,2) NOT NULL AFTER description");
    }
    async down(queryRunner) {
        await queryRunner.dropColumn("products", "price");
        await queryRunner.dropColumn("products", "description");
    }
}
//# sourceMappingURL=1796274138949-AddDescriptionAndPriceToProducts.js.map