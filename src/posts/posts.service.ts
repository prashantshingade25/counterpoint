import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostsService {
    constructor(private prisma: PrismaService) { }

    async create(data: any) {
        try {
            return await this.prisma.post.create({
                data: {
                    ...data,
                },
            });
        } catch (error) {
           
            throw error;
        }
    }

    async findAll(tag?: string, page = 1, limit = 5) {
        const skip = (page - 1) * limit;

        const where = tag
            ? { tags: { has: tag } }
            : {};

        const [posts, total] = await Promise.all([
            this.prisma.post.findMany({
                where,
                skip,
                take: limit,
                orderBy: { publishedAt: 'desc' },
            }),
            this.prisma.post.count({ where }),
        ]);

        return {
            data: posts,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }

    async findBySlug(slug: string) {
        return this.prisma.post.findUnique({
            where: { slug },
        });
    }
}