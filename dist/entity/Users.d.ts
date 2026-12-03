import type { Situations } from "./Situations.js";
export declare class Users {
    id: number;
    name: string;
    email: string;
    password: string;
    recoverPassword: string;
    situation: Situations;
    createdAt: Date;
    updatedAt: Date;
    hashPassword(): Promise<void>;
    comparePassword(password: string): Promise<boolean>;
}
//# sourceMappingURL=Users.d.ts.map