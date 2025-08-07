import { IsNotEmpty, IsOptional, IsString } from "class-validator";

/* eslint-disable prettier/prettier */
export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    username: string;

    @IsOptional()
    lastname?: string;

    @IsString()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    authStrategy: string;
}