import { Transfer } from "../entities/transfer.entity.js";

export interface TransferRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Transfer[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Transfer | null>;

    save(transfer: Transfer): Promise<Transfer>;
}

export const TRANSFER_REPOSITORY = Symbol('TRANSFER_REPOSITORY');