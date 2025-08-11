import { Injectable } from '@nestjs/common';

@Injectable()
export class GrdService {
  private users: string[] = ['UserA', 'UserB', 'UserC'];
  private readonly customers = [
    {
      apiKey: 'userA101',
      name: 'UserA',
      email: 'userA@example.com',
    },
    {
      apiKey: 'userB102',
      name: 'UserB',
      email: 'userB@example.com',
    },
    {
      apiKey: 'userC103',
      name: 'UserC',
      email: 'userC@example.com',
    },
  ];

  getCustomer(apiKey: string) {
    return this.customers.find((customer) => customer.apiKey === apiKey);
  }

  getUsers(): string[] {
    return this.users;
  }
}
