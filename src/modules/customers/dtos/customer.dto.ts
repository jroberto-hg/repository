import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsEmail, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CustomerDto {
    @ApiProperty({ 
        description: 'Nombre completo o razón social del cliente', 
        example: 'Juan Pérez' 
    })
    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    @MaxLength(150, { message: 'El nombre no puede superar los 150 caracteres' })
    name: string;

    @ApiPropertyOptional({
        description: 'Correo electrónico del cliente', 
        example: 'juan.perez@example.com' 
    })
    @IsOptional()
    @IsEmail({}, { message: 'El formato del correo electrónico no es válido' })
    email?: string;

    @ApiPropertyOptional({
        description: 'Número de teléfono o celular del cliente', 
        example: '6671234567' 
    })
    @IsOptional()
    @IsString({ message: 'El teléfono debe ser una cadena de texto' })
    @MaxLength(20, { message: 'El teléfono no puede superar los 20 caracteres' })
    phone?: string;

    @ApiPropertyOptional({
        description: 'Identificación fiscal, RFC o NIT del cliente', 
        example: 'XAXX010101000' 
    })
    @IsOptional()
    @IsString({ message: 'El identificador fiscal debe ser una cadena de texto' })
    @MaxLength(20, { message: 'El tax_id no puede superar los 20 caracteres' })
    tax_id?: string;

    @ApiPropertyOptional({
        description: 'Dirección física o domicilio del cliente', 
        example: 'Blvd. Alvaro Obregón #123, Centro' 
    })
    @IsOptional()
    @IsString({ message: 'La dirección debe ser una cadena de texto' })
    @MaxLength(255, { message: 'La dirección no puede superar los 255 caracteres' })
    address?: string;

    @ApiPropertyOptional({
        description: 'Indica si el cliente está activo en el sistema', 
        default: true, 
        example: true 
    })
    @IsOptional()
    @IsBoolean({ message: 'El campo is_active debe ser un valor booleano' })
    is_active?: boolean;
}