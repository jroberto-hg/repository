import { ApiProperty } from "@nestjs/swagger";

export class Meta {
    @ApiProperty({ 
        description: 'Identificador único de la transacción', 
        example: 'tx-9b8a7f6c5d' 
    })
    transactionId: string;

    @ApiProperty({ 
        description: 'Estado textual de la respuesta', 
        example: 'SUCCESS' 
    })
    status: string;

    @ApiProperty({ 
        description: 'Código de estado HTTP asociado', 
        example: 200 
    })
    statusCode: number;

    @ApiProperty({ 
        description: 'Marca de tiempo en formato ISO 8601', 
        example: '2026-11-13T18:30:00.000Z' 
    })
    timestamp: string;
}

export class WebResponse<T> {
    @ApiProperty({ 
        description: 'Metadatos de la transacción y respuesta', 
        type: Meta, 
        nullable: true 
    })
    meta: Meta | null = null;

    @ApiProperty({ 
        description: 'Carga útil (payload) con los datos de la respuesta', 
        nullable: true 
    })
    data: T | null = null;

    @ApiProperty({ 
        description: 'Tipo o indicador numérico adicional', 
        example: 0 
    })
    type: number = 0;

    @ApiProperty({ 
        description: 'Mensaje descriptivo del resultado de la operación', 
        example: 'OK' 
    })
    message: string = "OK";

    constructor(
        data: T, 
        statusCode: number = 200, 
        status: string = "SUCCESS",
        message: string = "OK",
        transactionId?: string, 
    ) {
        this.meta = {
            transactionId: transactionId || generateTransactionId(),
            status: status,
            statusCode: statusCode,
            timestamp: new Date().toISOString(),
        }
        this.data = data;
        this.message = message;
    }
}

// función auxiliar para generar un ID de transacción único si no se provee
function generateTransactionId(): string {
    return 'tx-' + Math.random().toString(36).substring(2, 15);
}