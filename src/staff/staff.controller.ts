import { Body, Controller, Post, Get, Param, Put, Delete } from '@nestjs/common';
import { StaffService } from './staff.service';
import { CreateStaffDto, LoginDto } from './dto/create-staff.dto';

@Controller('staff')
export class StaffController {
  constructor(private readonly service: StaffService) {}

  @Post('register')
  register(@Body() dto: CreateStaffDto) {
    return this.service.register(dto);
  }

  // Backward-compatible POST /staff
  @Post()
  create(@Body() dto: CreateStaffDto) {
    return this.service.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.service.login(dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Put(':id/activate')
  activate(@Param('id') id: string) {
    return this.service.activate(+id);
  }
}
