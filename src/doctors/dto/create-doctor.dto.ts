export class CreateDoctorDto {
  name!: string;
  qualification?: string;
  specialization?: string;
  yearsExperience?: number;
  consultationFee?: number;
  availableDays?: string;
  startTime?: string;
  endTime?: string;
  lunchStart?: string;
  lunchEnd?: string;
  consultationDuration?: number;
  maxPatientsPerDay?: number;
  departmentId?: number;
}
