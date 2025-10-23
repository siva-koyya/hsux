import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly service: AppointmentsService) {}

  // Bulk insert appointments
  @Post()
  async createBulk(@Body() dtos: any[]) {
    console.log('📬 POST /appointments received:', dtos);
    return this.service.createBulk(dtos);
  }

  // Get all appointments
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // Get appointments by patient mobile
  @Get('by-mobile')
  findByMobile(@Query('mobile') mobile: string) {
    return this.service.findByMobile(mobile);
  }
}
