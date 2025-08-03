import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, MoreThan, Repository } from 'typeorm';
import { Appointment } from '../entity/appintment.entity';
import { Doctor } from 'src/doctor/entity/doctor.entity';
import { CreateAppointmentDto } from '../dto/create-appointment.dto';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepo: Repository<Appointment>,
    @InjectRepository(Doctor)
    private doctorRepo: Repository<Doctor>,
  ) {}

   async create(dto: CreateAppointmentDto): Promise<Appointment> {
    const { patientName, startTime, endTime, doctorId } = dto;

    const doctor = await this.doctorRepo.findOne({ where: { id: doctorId } });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    const overlap = await this.appointmentRepo.findOne({
      where: {
        doctor: { id: doctorId },
        startTime: new Date(startTime),
        endTime: new Date(endTime),
      },
    });

    if (overlap) {
      throw new ConflictException('Time slot already booked for this doctor');
    }

    const appointment = this.appointmentRepo.create({
      doctor,
      patientName,
      startTime,
      endTime,
    });

    return this.appointmentRepo.save(appointment);
  }

  async findAllFiltered(filter: {
    doctorId?: number;
    patientName?: string;
    page: number;
    limit: number;
  }): Promise<{
    data: Appointment[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }> {
    const { doctorId, patientName, page, limit } = filter;

    const query = this.appointmentRepo
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.doctor', 'doctor');

    if (doctorId) {
      query.andWhere('doctor.id = :doctorId', { doctorId });
    }

    if (patientName) {
      query.andWhere('LOWER(appointment.patientName) LIKE LOWER(:patientName)', {
        patientName: `%${patientName}%`,
      });
    }

    query.skip((page - 1) * limit).take(limit).orderBy('appointment.startTime', 'DESC');

    const [data, total] = await query.getManyAndCount();

    return {
      data,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }


  async findOne(id: number): Promise<Appointment | null> {
    return this.appointmentRepo.findOne({
      where: { id },
      relations: ['doctor'],
    });
  }

  async findByDoctor(doctorId: number): Promise<Appointment[]> {
    const doctor = await this.doctorRepo.findOne({ where: { id: doctorId } });
    if (!doctor) throw new NotFoundException('Doctor not found');

    return this.appointmentRepo.find({
      where: { doctor: { id: doctorId } },
      relations: ['doctor'],
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.appointmentRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Appointment not found');
    return { message: 'Appointment deleted successfully' };
  }
}
