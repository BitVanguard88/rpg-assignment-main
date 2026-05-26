import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PubSub } from 'graphql-subscriptions';
import { Repository } from 'typeorm';
import { Post } from './post.entity';
import { PostModel } from './post.model';
import { UserModel } from '../users/user.model';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
  ) {}

  async findAll(): Promise<PostModel[]> {
    const posts = await this.postsRepository.find({
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
    return posts.map((post) => this.toPostModel(post));
  }

  async create(authorId: string, content: string, pubSub: PubSub): Promise<PostModel> {
    const post = this.postsRepository.create({ content, authorId });
    const saved = await this.postsRepository.save(post);

    const withAuthor = await this.postsRepository.findOne({
      where: { id: saved.id },
      relations: ['author'],
    });

    if (!withAuthor) {
      throw new NotFoundException('Post not found after creation');
    }

    const model = this.toPostModel(withAuthor);
    await pubSub.publish('postCreated', { postCreated: model });
    return model;
  }

  private toPostModel(post: Post): PostModel {
    const author: UserModel = {
      id: post.author.id,
      email: post.author.email,
      createdAt: post.author.createdAt,
    };

    return {
      id: post.id,
      content: post.content,
      createdAt: post.createdAt,
      author,
    };
  }
}
