import { Injectable, BadRequestException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateStaffDto, LoginDto } from './dto/create-staff.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StaffService {
  constructor(private prisma: PrismaService) {}

  // Register new staff
  async register(dto: CreateStaffDto) {
    // Ensure fullName and email are provided
    if (!dto.fullName || !dto.email) {
      throw new BadRequestException('Full name and email are required');
    }

    // Use default password if none provided
    const password = dto.password?.trim() || 'Default@123';
    const hashedPassword = await bcrypt.hash(password, 10);

    return this.prisma.staff.create({
      data: {
        fullName: dto.fullName,
        email: dto.email,
        phone: dto.phone,
        password: hashedPassword,
        active: true, // set new staff as active by default
      },
    });
  }

  // Login staff
  async login(dto: LoginDto) {
    if (!dto.email || !dto.password) {
      throw new BadRequestException('Email and password are required');
    }

    const staff = await this.prisma.staff.findUnique({ where: { email: dto.email } });
    if (!staff) throw new UnauthorizedException('Invalid email or password');

    const isPasswordValid = await bcrypt.compare(dto.password, staff.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid email or password');

    return {
      id: staff.id,
      email: staff.email,
      fullName: staff.fullName,
      status: staff.active ? 'Active' : 'Inactive',
    };
  }

  // Get all staff
  findAll() {
    return this.prisma.staff.findMany();
  }

  // Activate staff
  async activate(id: number) {
    const staff = await this.prisma.staff.findUnique({ where: { id } });
    if (!staff) throw new NotFoundException('Staff not found');

    return this.prisma.staff.update({
      where: { id },
      data: { active: true },
    });
  }

  // Remove staff
  async remove(id: number) {
    const staff = await this.prisma.staff.findUnique({ where: { id } });
    if (!staff) throw new NotFoundException('Staff not found');

    return this.prisma.staff.delete({ where: { id } });
  }
}
