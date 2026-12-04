import { IsBoolean, IsInt, IsString } from "class-validator";


export class CreateRendorsegDto {
    @IsString()
    licencePlate: string;

    @IsInt()
    speed: number;

    @IsInt()
    fine: number;

    @IsBoolean()
    active: boolean;
}
