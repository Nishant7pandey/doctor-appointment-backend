import { IsISO8601, IsNotEmpty, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({ example: 1, description: 'Doctor ID to book appointment with' })
  @IsNotEmpty()
  @IsNumber()
  doctorId: number;

  @ApiProperty({ example: 'John Doe', description: 'Name of the patient' })
  @IsNotEmpty()
  @IsString()
  patientName: string;

  @ApiProperty({
    example: '2025-08-02T10:00:00.000Z',
    description: 'Start time of appointment (ISO 8601 format)',
  })
  @IsNotEmpty()
  @IsISO8601()
  startTime: string;

  @ApiProperty({
    example: '2025-08-02T11:00:00.000Z',
    description: 'End time of appointment (ISO 8601 format)',
  })
  @IsNotEmpty()
  @IsISO8601()
  endTime: string;
}
