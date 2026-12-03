import { Entity, PrimaryGeneratedColumn, Column, JoinColumn, ManyToOne, BeforeInsert, BeforeUpdate } from "typeorm"
import type { Situations } from "./Situations.js"
import bcrypt from "bcryptjs";

@Entity("users")
export class Users {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    name!: string

    @Column({ unique: true })
    email!: string

    @Column({})
    password!: string

    @Column({ unique: true })
    recoverPassword!: string

    @ManyToOne("Situations", (situations: Situations) => situations.users)
    @JoinColumn({ name: "situation_id" })
    situation!: Situations

    @Column("timestamp", {
        default: () => "CURRENT_TIMESTAMP",
    })
    createdAt!: Date

    @Column("timestamp", {
        default: () => "CURRENT_TIMESTAMP",
        onUpdate: "CURRENT_TIMESTAMP",
    })
    updatedAt!: Date

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword(){
        if (this.password) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    }


    async comparePassword(password: string): Promise<boolean> {
        return bcrypt.compare(password, this.password);
    }
}