import { Doctor } from "../../doctor/entity/doctor.entity";
import { Entity, PrimaryGeneratedColumn,  Column, ManyToOne } from "typeorm";

@Entity()
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Doctor, (doctor) => doctor.appointments, {eager: true})
    doctor: Doctor;

    @Column()
    patientName: string;

    @Column({type: 'timestamp'})
    startTime: Date;

    @Column({type: 'timestamp'})
    endTime: Date;
}