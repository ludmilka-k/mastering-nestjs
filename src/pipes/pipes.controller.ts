import {
  Controller,
  Get,
  Param,
  ParseArrayPipe,
  ParseBoolPipe,
  ParseFloatPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';

@UsePipes(new ValidationPipe({ transform: true }))
@Controller('pipes')
export class PipesController {
  @Get(':id/int')
  getId(@Param('id', ParseIntPipe) id: number) {
    return `Fetched id: ${id}`;
  }

  @Get(':id/float')
  getPrice(@Param('id', ParseFloatPipe) id: number) {
    return `Fetched price: ${id}`;
  }

  @Get(':id/bool')
  getVal(
    @Param('id') id: number,
    @Query('isActive', ParseBoolPipe) isActive: boolean,
  ) {
    if (isActive) {
      return `Welcome admin!`;
    } else {
      return `Welcome user!`;
    }
  }

  @Get(':id/array')
  getArray(
    @Param('id') id: number,
    @Query('num', new ParseArrayPipe({ items: Number })) num: number[],
  ) {
    return num;
  }

  @Get(':id/uuid')
  getUUID(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    return `Id retrieved: ${id}`;
  }
}
