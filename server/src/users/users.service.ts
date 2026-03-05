import { Injectable, NotFoundException, Query } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  getAllUsers() {
    return this.userRepository.find({
      order: { id: 'ASC' },
    });
  }

  getUsersSearch(
    @Query('name') name: string,
    @Query('age') age: number,
  ): Promise<User | null> {
    return this.userRepository.findOneBy({
      name,
      age,
    });
  }

  async getUsersById(id: number): Promise<User | null> {
    const user = await this.userRepository.findOneBy({ id });
    if (user === null) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  create(body: CreateUserDto) {
    const name = body.name;
    const age = body.age;

    if (!name && !age) {
      throw new NotFoundException('User not valid: no name field');
    }

    const user = this.userRepository.create({ name, age });
    this.userRepository.save(user);

    return { message: 'User created', data: user };
  }

  async update(body: User) {
    const user = await this.userRepository.findOneBy({ id: body.id });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    Object.assign(user, body);

    const updatedUser = await this.userRepository.save(user);

    return { message: 'User was updated', body: updatedUser };
  }

  async delete(id: number) {
    const result = await this.userRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return { message: `User with id ${id} removed`, id };
  }
}
