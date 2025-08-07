import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
// la ruta será 
export class UsersController {
    // Se hace el llamo del service para poder realizar el servicio de guardado 
    // de los datos
    constructor(private usersService: UsersService) { }

    @Get()
    // tipo de dato va a retornar ese tipo de datos
    getUsers(@Query('username') username:string):Promise<User[]> {
        return this.usersService.getUsers(username);
    }

    @Get()
    // tipo de dato va a retornar ese tipo de datos
    getUser(@Query('username') username:string) {
        console.log("🚀 ~ UsersController ~ getUser ~ username:", username)
        return this.usersService.getUser(username);
    }

    // Post para el metodo que se va a realizar
    @Post()
    // Body porque es donde se va a realziar el usuario y de ahí lo va a extraer
    // newUser es de tipo CreateUserDto
    createUser(@Body() newUser: CreateUserDto) {
        console.log("🚀 ~ UsersController ~ createUser ~ newUser:", newUser)
        return this.usersService.createUser(newUser)
    }

    @Delete(':id')
    deleteUser(@Param('id', ParseIntPipe) id:number){
        return this.usersService.deleteUser(id);
    }

    @Patch(':id')
    updateUser(@Param('id', ParseIntPipe)id:number, @Body() user:UpdateUserDto){
        return this.usersService.updateUser(id, user)
    }

}
