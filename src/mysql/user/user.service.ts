import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user';
import { Repository } from 'typeorm';
import { UserDTO } from 'src/mysql/dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async createUser(createUser: UserDTO) {
    const hashedPassword = await bcrypt.hash(createUser.password, 10);

    const newUser = this.userRepository.create({
      ...createUser,
      password: hashedPassword,
    });
    return await this.userRepository.save(newUser).catch((err) => {
      console.error('Error saving user: ', err);
    });
  }

  async findUserByUsername(username: string) {
    return await this.userRepository.findOne({ where: { username } });
  }

  async comparePasswords(password: string, hashedPassword: string) {
    return await bcrypt.compare(password, hashedPassword);
  }
}
