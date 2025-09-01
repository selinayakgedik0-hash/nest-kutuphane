import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';

@Controller('book')
export class BookController {

    constructor(private readonly bookService: BookService){}

    @Post()
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    create(@Body() createBookDto: CreateBookDto){

        return this.bookService.create(createBookDto);
    }

    @Get()
    findAll(){

        return this.bookService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string){

        return this.bookService.findOne(id);
    }

    @Put(':id')
    @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted:true}))
    update(@Param('id') id: string, @Body() updateData: Partial<CreateBookDto>){

        return this.bookService.update(id, updateData);
    }

    @Delete(':id')
    remove(@Param('id') id: string){

        return this.bookService.remove(id);
    }
}
