import {
  IsAlphanumeric,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';
// import { Type } from 'class-transformer';

export enum City {
  NY = 'NY',
  London = 'London',
  Kyiv = 'Kyiv',
}

export class AuthDto {
  @IsString()
  @Length(3, 20)
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsAlphanumeric()
  @IsNotEmpty()
  @MinLength(8, {
    message:
      'Password is too short, minimal length required is of $constraint1 characters',
  })
  @MaxLength(15, {
    message: 'Password should be within $constraint1 characters length',
  })
  password: string;

  @IsEnum(['USA', 'UK', 'UA'], {
    message: 'Country must be from [ $constraint1 ], not $value',
  })
  country: string;

  @IsEnum(City)
  city: City;

  @IsDateString()
  // @Type(() => Date)
  dob: Date;

  @IsOptional()
  @IsNumber()
  phone: number;
}
