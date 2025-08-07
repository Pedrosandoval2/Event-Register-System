"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const users_module_1 = require("./users/users.module");
const typeorm_1 = require("@nestjs/typeorm");
const qr_codes_service_1 = require("./qr-codes/qr-codes.service");
const qr_codes_controller_1 = require("./qr-codes/qr-codes.controller");
const qr_codes_module_1 = require("./qr-codes/qr-codes.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: 'localhost',
                port: 3308,
                username: 'root',
                password: '12345',
                database: 'registerEvent',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: true,
            }), users_module_1.UsersModule, qr_codes_module_1.QrCodesModule],
        controllers: [app_controller_1.AppController, qr_codes_controller_1.QrCodesController],
        providers: [app_service_1.AppService, qr_codes_service_1.QrCodesService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map