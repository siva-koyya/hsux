import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService) {}

  // ✅ Create a single doctor
  create(dto: CreateDoctorDto) {
    const data = {
      name: dto.name,
      qualification: dto.qualification ?? 'MBBS',
      specialization: dto.specialization ?? 'General',
      yearsExperience: Number((dto as any).experience ?? dto.yearsExperience ?? 5),
      consultationFee: Number((dto as any).fee ?? dto.consultationFee ?? 1000),
      availableDays: Array.isArray(dto.availableDays)
        ? dto.availableDays.join(',')
        : dto.availableDays ?? 'Monday,Tuesday,Wednesday,Thursday,Friday',
      startTime: dto.startTime ?? '09:00',
      endTime: dto.endTime ?? '17:00',
      lunchStart: dto.lunchStart ?? '13:00',
      lunchEnd: dto.lunchEnd ?? '14:00',
      consultationDuration: Number(dto.consultationDuration ?? 15),
      maxPatientsPerDay: Number(dto.maxPatientsPerDay ?? 20),
      departmentId: Number(dto.departmentId ?? 1),
    };

    return this.prisma.doctor.create({ data });
  }

  // ✅ Bulk insert doctors
  async createBulk(doctors: CreateDoctorDto[]) {
    const formattedDoctors = doctors.map((dto) => ({
      name: dto.name,
      qualification: dto.qualification ?? 'MBBS',
      specialization: dto.specialization ?? 'General',
      yearsExperience: Number((dto as any).experience ?? dto.yearsExperience ?? 5),
      consultationFee: Number((dto as any).fee ?? dto.consultationFee ?? 1000),
      availableDays: Array.isArray(dto.availableDays)
        ? dto.availableDays.join(',')
        : dto.availableDays ?? 'Monday,Tuesday,Wednesday,Thursday,Friday',
      startTime: dto.startTime ?? '09:00',
      endTime: dto.endTime ?? '17:00',
      lunchStart: dto.lunchStart ?? '13:00',
      lunchEnd: dto.lunchEnd ?? '14:00',
      consultationDuration: Number(dto.consultationDuration ?? 15),
      maxPatientsPerDay: Number(dto.maxPatientsPerDay ?? 20),
      departmentId: Number(dto.departmentId ?? 1),
    }));

    return this.prisma.doctor.createMany({
      data: formattedDoctors,
    });
  }

  // ✅ Get all doctors
  findAll() {
    return this.prisma.doctor.findMany({
      include: {
        department: true,
      },
    });
  }

  // ✅ Get a single doctor
  findOne(id: number) {
    return this.prisma.doctor.findUnique({
      where: { id },
      include: { department: true },
    });
  }

  // ✅ Update doctor
  update(id: number, dto: CreateDoctorDto) {
    const data = {
      name: dto.name,
      qualification: dto.qualification ?? 'MBBS',
      specialization: dto.specialization ?? 'General',
      yearsExperience: Number((dto as any).experience ?? dto.yearsExperience ?? 5),
      consultationFee: Number((dto as any).fee ?? dto.consultationFee ?? 1000),
      availableDays: Array.isArray(dto.availableDays)
        ? dto.availableDays.join(',')
        : dto.availableDays ?? 'Monday,Tuesday,Wednesday,Thursday,Friday',
      startTime: dto.startTime ?? '09:00',
      endTime: dto.endTime ?? '17:00',
      lunchStart: dto.lunchStart ?? '13:00',
      lunchEnd: dto.lunchEnd ?? '14:00',
      consultationDuration: Number(dto.consultationDuration ?? 15),
      maxPatientsPerDay: Number(dto.maxPatientsPerDay ?? 20),
      departmentId: Number(dto.departmentId ?? 1),
    };

    return this.prisma.doctor.update({
      where: { id },
      data,
    });
  }

  // ✅ Delete doctor
  remove(id: number) {
    return this.prisma.doctor.delete({ where: { id } });
  }
}
