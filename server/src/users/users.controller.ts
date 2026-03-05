import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.dto';
import { User } from './user.entity';
import { AuthGuard } from './auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAllUsers(): Promise<User[]> {
    return this.usersService.getAllUsers();
  }

  @Get('search')
  getUsersSearch(
    @Query('name') name: string,
    @Query('age', ParseIntPipe) age: number,
  ): Promise<User | null> {
    return this.usersService.getUsersSearch(name, age);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  getUsersById(@Param('id', ParseIntPipe) id: number): Promise<User | null> {
    return this.usersService.getUsersById(id);
  }

  @Post()
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Put()
  updateUser(@Body() body: User) {
    return this.usersService.update(body);
  }

  @Delete(':id')
  deleteUser(
    @Param('id') id: number,
  ): Promise<{ message: string; id: number }> {
    return this.usersService.delete(id);
  }
}
