import { DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import { User } from '../user/user.entity';
import { Doctor } from '../doctor/entity/doctor.entity';
import { Appointment } from '../appointment/entity/appintment.entity';

dotenv.config();

const ormConfig: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [User, Doctor, Appointment],
  synchronize: true,
};

export default ormConfig;
