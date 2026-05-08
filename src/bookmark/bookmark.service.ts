import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { Bookmark } from './schema/bookmark.schema';

@Injectable()
export class BookmarkService {
  constructor(
    @InjectModel(Bookmark.name)
    private readonly bookmarkModel: Model<Bookmark>,
  ) {}

  async create(createBookmarkDto: CreateBookmarkDto) {
    const bookmark = await this.bookmarkModel.create({
  ...createBookmarkDto
});

    return {
      message: 'Bookmark added successfully',
      bookmark,
    };
  }

  async findAll() {
    return this.bookmarkModel.find();
  }

  async findOne(id: string) {
    const bookmark = await this.bookmarkModel.findById(id);

    if (!bookmark) {
      throw new NotFoundException('bookmark not found');
    }

    return bookmark;
  }

  async update(id: string, updateBookmarkDto: UpdateBookmarkDto) {
    const bookmark = await this.bookmarkModel.findByIdAndUpdate(
      id,
      updateBookmarkDto,
      { new: true },
    );

    if (!bookmark) {
      throw new NotFoundException('bookmark not found');
    }

    return {
      message: 'bookmark updated',
      bookmark,
    };
  }

  async remove(id: string) {
    const bookmark = await this.bookmarkModel.findByIdAndDelete(id);

    if (!bookmark) {
      throw new NotFoundException('bookmark not found');
    }

    return {
      message: 'bookmark deleted successfully',
    };
  }

  async getUserBookmarks(userId: string) {
    return this.bookmarkModel.find({ userId });
  }
}