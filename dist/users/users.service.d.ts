import { HttpException } from '@nestjs/common';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    createUser(user: CreateUserDto): Promise<User>;
    getUsers(username?: string): Promise<User[]>;
    getUser(username: string): Promise<User[]>;
    deleteUser(id: number): HttpException | Promise<import("typeorm").DeleteResult>;
    updateUser(id: number, user: UpdateUserDto): HttpException | Promise<import("typeorm").UpdateResult>;
}
