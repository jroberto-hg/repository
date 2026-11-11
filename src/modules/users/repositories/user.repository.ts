import { User } from "../entities/user.entity.js";

export interface IUserRepository {
    findAll(): Promise<User[]>;

    findById(id: number): Promise<User | null>;
    
    findByUsername(username: string): Promise<User | null>;

    findByEmail(email: string): Promise<User | null>;

    findByEmailWithAppKey(email: string): Promise<User | null>;

    findByUsernameWithAppKey(username: string): Promise<User | null>;
    
    create(user: Partial<User>): Promise<User>;

    update(id: number, user: Partial<User>): Promise<User>;

    save(user: User): Promise<User>;

    delete(id: number): Promise<void>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');