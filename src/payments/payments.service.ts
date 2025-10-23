import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  create(dto: any) {
    return this.prisma.payment.create({ data: dto as any });
  }

  findAll() {
    return this.prisma.payment.findMany();
  }
}
