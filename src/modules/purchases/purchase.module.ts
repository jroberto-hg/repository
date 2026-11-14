import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Purchase } from "./entities/purchase.entity.js";
import { PurchaseDetail } from "./entities/purchase-detail.entity.js";
import { Product } from "../catalog/entities/product.entity.js";
import { PurchaseController } from "./purchase.controller.js";
import { PurchaseService } from "./puchase.service.js";
import { PosSocketAdapter } from "../../commons/events/adapters/pos-socket.adapters.js";
import { PURCHASE_REPOSITORY } from "./repositories/purchase.repository.js";
import { PurchaseRepositoryImpl } from "./repositories/impl/purchase.repository.impl.js";

@Module({
    imports: [
        TypeOrmModule.forFeature([Purchase, PurchaseDetail, Product]),
    ],
    controllers: [PurchaseController],
    providers: [
        PurchaseService,
        PosSocketAdapter,
        {
            provide: PURCHASE_REPOSITORY,
            useClass: PurchaseRepositoryImpl,
        },
    ],
    exports: [PurchaseService],
})
export class PurchaseModule {}