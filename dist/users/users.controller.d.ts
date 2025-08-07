import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getUsers(username: string): Promise<User[]>;
    getUser(username: string): Promise<User[]>;
    createUser(newUser: CreateUserDto): Promise<User>;
    deleteUser(id: number): import("@nestjs/common").HttpException | Promise<import("typeorm").DeleteResult>;
    updateUser(id: number, user: UpdateUserDto): import("@nestjs/common").HttpException | Promise<import("typeorm").UpdateResult>;
}
