import { Appointment } from '../../appointment/entity/appintment.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";

@Entity()
export class Doctor {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    specialization: string;

    @OneToMany(() => Appointment, (appointment) => appointment.doctor)
    appointments: Appointment[]

    @Column({ nullable: true })
    phone?: string;
}

