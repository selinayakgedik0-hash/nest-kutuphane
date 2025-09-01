import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { Model, Types } from 'mongoose';
import { Book, BookDocument } from './schemas/book.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class BookService {

    constructor(@InjectModel(Book.name) private bookModel:Model<BookDocument>){}

    async create(createBookDto: CreateBookDto): Promise<Book>{

        const newBook = new this.bookModel(createBookDto);

        return newBook.save();
    }

    async findAll(): Promise<Book[]>{

        return this.bookModel.find().exec();
    }

    async findOne(id: string): Promise<Book | null>{

        return this.bookModel.findById(id).exec();
    }

    async update(id: string, updateData: Partial<CreateBookDto>): Promise<Book | null>{

        if(!Types.ObjectId.isValid(id)){
            throw new BadRequestException('gecersiz id');
        }

        return this.bookModel.findByIdAndUpdate(id, updateData, {new: true});
    }

    async remove(id: string): Promise<Book | null>{

        if(!Types.ObjectId.isValid(id)){
            throw new BadRequestException('gecersiz id');
        }

        return this.bookModel.findByIdAndDelete(id);
    }
}
