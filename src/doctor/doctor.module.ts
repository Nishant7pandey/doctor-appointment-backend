import { Module } from "@nestjs/common";
import { Doctor } from "./entity/doctor.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DoctorController } from "./controller/doctor.controller";
import { DoctorService } from "./service/doctor.service";

@Module({
    imports: [TypeOrmModule.forFeature([Doctor])],
    controllers: [DoctorController],
    providers: [DoctorService],
    exports: [DoctorService],
})

export class DoctorModule {}