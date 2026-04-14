import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AddressService {
  constructor(private prisma: PrismaService) {}

  create(data) {
    return this.prisma.address.create({ data });
  }

  findAll() {
    return this.prisma.address.findMany({
      include: { user: true },
    });
  }

  findOne(id: string) {
    return this.prisma.address.findUnique({
      where: { id },
      include: { user: true },
    });
  }

  update(id: string, data) {
    return this.prisma.address.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.address.delete({
      where: { id },
    });
  }
}