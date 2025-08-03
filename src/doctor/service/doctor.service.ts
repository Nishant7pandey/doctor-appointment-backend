import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FindOptionsWhere, ILike, Repository } from "typeorm";
import { Doctor } from "../entity/doctor.entity";
import { CreateDoctorDto } from "../dto/create-doctor.dto";
import { UpdateDoctorDto } from "../dto/update-doctor.dto";


interface FindAllOptions {
  specialization?: string;
  page: number;
  limit: number;
}

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepo: Repository<Doctor>,
  ) {}

  async create(createDto: CreateDoctorDto): Promise<Doctor> {
    const doctor = this.doctorRepo.create(createDto);
    return this.doctorRepo.save(doctor);
  }


  async findAll(options: FindAllOptions) {
    const { specialization, page, limit } = options;

    const where: FindOptionsWhere<Doctor> = {};
    if (specialization) {
      where.specialization = ILike(`%${specialization}%`);
    }

    const [doctors, total] = await this.doctorRepo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { name: 'ASC' },
    });

    return {
      data: doctors,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }


  async findOne(id: string): Promise<Doctor> {
    const doctor = await this.doctorRepo.findOne({ where: { id: Number(id) },relations: ['appointments'], });
    if (!doctor) throw new NotFoundException('Doctor not found');
    return doctor;
  }

  async update(id: string, updateDto: UpdateDoctorDto): Promise<Doctor> {
    const doctor = await this.findOne(id);
    const updated = this.doctorRepo.merge(doctor, updateDto);
    return this.doctorRepo.save(updated);
  }

  async remove(id: string): Promise<void> {
    const result = await this.doctorRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Doctor not found');
  }
}