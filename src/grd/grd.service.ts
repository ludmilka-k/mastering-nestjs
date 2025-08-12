import { Injectable } from '@nestjs/common';
import { Role } from '../enum/roles.enum';

@Injectable()
export class GrdService {
  private users: string[] = ['UserA', 'UserB', 'UserC'];
  private readonly customers = [
    {
      apiKey: 'userA101',
      name: 'UserA',
      email: 'userA@example.com',
      role: [Role.ADMIN],
    },
    {
      apiKey: 'userB102',
      name: 'UserB',
      email: 'userB@example.com',
      role: [Role.USER],
    },
    {
      apiKey: 'userC103',
      name: 'UserC',
      email: 'userC@example.com',
      role: [Role.USER],
    },
  ];

  getCustomer(apiKey: string) {
    return this.customers.find((customer) => customer.apiKey === apiKey);
  }

  getUsers(): string[] {
    return this.users;
  }

  addCustomer(customer: any) {
    return this.customers.push(customer);
  }
}
