import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly service: DoctorsService) {}

  // ✅ Create a single doctor
  @Post()
  create(@Body() dto: CreateDoctorDto) {
    return this.service.create(dto);
  }

  // ✅ Bulk create multiple doctors at once
  @Post('bulk')
  createBulk(@Body() doctors: CreateDoctorDto[]) {
    return this.service.createBulk(doctors);
  }

  // ✅ Get all doctors
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // ✅ Get doctor by ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  // ✅ Update doctor
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: CreateDoctorDto) {
    return this.service.update(+id, dto);
  }

  // ✅ Delete doctor
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
