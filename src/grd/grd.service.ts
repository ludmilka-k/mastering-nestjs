import { Injectable } from '@nestjs/common';

@Injectable()
export class GrdService {
  private users: string[] = ['UserA', 'UserB', 'UserC'];

  getUsers(): string[] {
    return this.users;
  }
}
