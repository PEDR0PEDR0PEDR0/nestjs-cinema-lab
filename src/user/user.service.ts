import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password,
        profile: {
          connect: { id: data.profileId },
        },
      },
      include: {
        profile: true,
        address: true,
      },
    });
  }

  findAll() {
    return this.prisma.user.findMany({
      include: { profile: true, address: true },
    });
  }

  findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { profile: true, address: true },
    });
  }

  async update(id: string, data: UpdateUserDto) {
    const { profileId, ...rest } = data;

    return this.prisma.user.update({
      where: { id },
      data: {
        ...rest,
        ...(profileId && {
          profile: {
            connect: { id: profileId },
          },
        }),
      },
      include: {
        profile: true,
        address: true,
      },
    });
  }

  remove(id: string) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}