// src/seeder/seed.ts
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../user/user.entity';
import { Doctor } from '../doctor/entity/doctor.entity';
import ormConfig from '../config/ormConfig';

const AppDataSource = new DataSource(ormConfig);

async function seed() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);
  const doctorRepo = AppDataSource.getRepository(Doctor);

  const password = await bcrypt.hash('password123', 10);
  const adminUser = userRepo.create({
    username: 'Admin',
    email: 'admin@gmail.com',
    password,
    role: UserRole.ADMIN,
  });

  const regularUser = userRepo.create({
    username: 'John Doe',
    email: 'john@example.com',
    password,
    role: UserRole.USER,
  });

  await userRepo.save([adminUser, regularUser]);
  const doctors = doctorRepo.create([
    { name: 'Dr. Aarti Sharma', specialization: 'Cardiologist' },
    { name: 'Dr. Sunil Menon', specialization: 'Dermatologist' },
    { name: 'Dr. Rohan Gupta', specialization: 'Neurologist' },
    { name: 'Dr. Meena Patil', specialization: 'Orthopedic' },
  ]);

  await doctorRepo.save(doctors);
  console.log('✅ Doctors seeded');

  await AppDataSource.destroy();
}

seed()
  .then(() => console.log('🌱 Seeding completed'))
  .catch((err) => {
    console.error('Seeding failed', err);
    AppDataSource.destroy();
  });
