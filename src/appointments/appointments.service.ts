import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

interface PatientDto {
  name: string;
  mobile: string;
}

interface AppointmentDto {
  bookingId?: string; // optional
  patient: PatientDto;
  doctor?: string;
  department?: string;
  scheduledFor: string; // ISO string
  durationMins: number;
  status: string;
}

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async createFromDto(dto: AppointmentDto) {
    const { patient, doctor, department, scheduledFor, durationMins, status } = dto;
    let { bookingId } = dto;

    // Validate required fields
    if (!patient?.name || !patient?.mobile) {
      throw new BadRequestException('Patient name and mobile are required');
    }
    if (!scheduledFor || isNaN(new Date(scheduledFor).getTime())) {
      throw new BadRequestException('Valid scheduledFor date/time is required');
    }
    if (!durationMins || durationMins <= 0) {
      throw new BadRequestException('Valid durationMins is required');
    }

    // Auto-generate bookingId
    if (!bookingId) bookingId = `BK${Date.now()}`;

    // Upsert department
    let dept = null;
    if (department) {
      dept = await this.prisma.department.upsert({
        where: { name: department },
        update: {},
        create: { name: department },
      });
    }

    // Upsert patient
    let patientRecord = await this.prisma.patient.findUnique({ where: { mobile: patient.mobile } });
    if (!patientRecord) {
      patientRecord = await this.prisma.patient.create({
        data: { fullName: patient.name, mobile: patient.mobile },
      });
    }

    // Find doctor if provided
    let doctorRecord = null;
    if (doctor) {
      doctorRecord = await this.prisma.doctor.findFirst({ where: { name: doctor } });
    }

    // Create or update appointment
    return this.prisma.appointment.upsert({
      where: { bookingId },
      update: {
        scheduledFor: new Date(scheduledFor),
        durationMins,
        status,
        doctorId: doctorRecord?.id || null,
        departmentId: dept?.id || null,
      },
      create: {
        bookingId,
        patientId: patientRecord.id,
        doctorId: doctorRecord?.id || null,
        departmentId: dept?.id || null,
        scheduledFor: new Date(scheduledFor),
        durationMins,
        status,
      },
      include: { patient: true, doctor: true, staff: true },
    });
  }

  async createBulk(dtos: AppointmentDto[]) {
    const results = [];
    for (const dto of dtos) {
      results.push(await this.createFromDto(dto));
    }
    return results;
  }

  findAll() {
    return this.prisma.appointment.findMany({
      include: { patient: true, doctor: true, staff: true },
    });
  }

  async findByMobile(mobile: string) {
    const patient = await this.prisma.patient.findUnique({ where: { mobile } });
    if (!patient) return [];
    return this.prisma.appointment.findMany({
      where: { patientId: patient.id },
      include: { doctor: true, staff: true },
    });
  }
}
