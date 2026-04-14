import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateAddressDto) {
    return this.prisma.address.create({
      data: {
        street: data.street,
        number: data.number,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        user: {
          connect: { id: data.userId }, // 🔥 relacionamento correto
        },
      },
      include: {
        user: true,
      },
    });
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

  async update(id: string, data: UpdateAddressDto) {
    const { userId, ...rest } = data;

    return this.prisma.address.update({
      where: { id },
      data: {
        ...rest,
        ...(userId && {
          user: {
            connect: { id: userId },
          },
        }),
      },
      include: {
        user: true,
      },
    });
  }

  remove(id: string) {
    return this.prisma.address.delete({
      where: { id },
    });
  }
}