import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { DoctorsModule } from './doctors/doctors.module';
import { StaffModule } from './staff/staff.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [PrismaModule, DoctorsModule, StaffModule, AppointmentsModule, PaymentsModule],
})
export class AppModule {}
