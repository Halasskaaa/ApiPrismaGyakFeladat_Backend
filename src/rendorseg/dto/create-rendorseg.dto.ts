import { IsBoolean, IsInt, IsPositive, IsString, Min } from "class-validator";


export class CreateRendorsegDto {
    @IsString()
    licencePlate: string;

    @IsInt()
    @IsPositive()
    speed: number;

    @IsInt()
    @Min(0)
    fine: number;

    @IsBoolean()
    active?: boolean;
}
