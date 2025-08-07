/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class CustomPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata): any {
    if (metadata.metatype === Date) {
      value = new Date(value);
      if (isNaN(value.getTime())) {
        throw new BadRequestException('Invalid date format');
      }
      value = value.toUTCString();
    }

    if (metadata.type === 'body' && metadata.data === 'name') {
      value = value.toUpperCase();
    } else if (metadata.type === 'param') {
      const idLength = parseInt(value, 10);
      if (!isNaN(idLength) && idLength > 0) {
        value = Math.floor(Math.random() * Math.pow(10, idLength));
      }
    }
    console.log(metadata.data);
    return value;
  }
}
