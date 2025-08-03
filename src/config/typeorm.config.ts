import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import * as dotenv from "dotenv";
import { Appointment } from "src/appointment/entity/appintment.entity";
import { Doctor } from "src/doctor/entity/doctor.entity";
import { User } from "src/user/user.entity";

dotenv.config();

export const typeOrmConfig: TypeOrmModuleOptions = {
    type: "postgres",
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [User, Doctor, Appointment],
    synchronize: true,
}
