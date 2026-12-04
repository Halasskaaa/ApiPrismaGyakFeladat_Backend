import { IsBoolean, IsInt, IsPositive, IsString, Matches, Min } from "class-validator";


export class CreateRendorsegDto {
    @IsString()
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[0-9]{3}$/)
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
