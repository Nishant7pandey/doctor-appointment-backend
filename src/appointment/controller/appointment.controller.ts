import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
  NotFoundException,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';
import { AppointmentService } from '../service/appointment.service';
import { CreateAppointmentDto } from '../dto/create-appointment.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('Appointments')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('appointments')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Post()
  create(@Body() dto: CreateAppointmentDto) {
    return this.appointmentService.create(dto);
  }

  @Get()
  @ApiQuery({ name: 'doctorId', required: false })
  @ApiQuery({ name: 'patientName', required: false })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  findAll(
    @Query('doctorId') doctorId?: number,
    @Query('doctorId') patientName?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.appointmentService.findAllFiltered({
      doctorId,
      patientName,
      page: +page,
      limit: +limit,
    });
  }

  @Get('doctor/:doctorId')
  findByDoctor(@Param('doctorId', ParseIntPipe) doctorId: number) {
    return this.appointmentService.findByDoctor(doctorId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const appt = await this.appointmentService.findOne(id);
    if (!appt) throw new NotFoundException('Appointment not found');
    return appt;
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.appointmentService.delete(id);
  }
}
