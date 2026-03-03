import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
    constructor(private readonly PostsService: PostsService) { }

    @Post()
    create(@Body() Body: any) {
        return this.PostsService.create(Body);
    }

    @Get()
    findAll(
        @Query('tag') tag?: string,
        @Query('page') page: number = 1,
    ) {
        return this.PostsService.findAll(tag, page);
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.PostsService.findBySlug(slug);
    }
}
