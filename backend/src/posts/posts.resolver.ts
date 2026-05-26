import { Inject, UseGuards } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver, Subscription } from '@nestjs/graphql';
import { PubSub } from 'graphql-subscriptions';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { GqlContext } from '../auth/gql-context';
import { PostModel } from './post.model';
import { PostsService } from './posts.service';

@Resolver(() => PostModel)
export class PostsResolver {
  constructor(
    private readonly postsService: PostsService,
    @Inject('PUB_SUB') private readonly pubSub: PubSub,
  ) {}

  @Query(() => [PostModel])
  posts(): Promise<PostModel[]> {
    return this.postsService.findAll();
  }

  @Mutation(() => PostModel)
  @UseGuards(GqlAuthGuard)
  createPost(
    @Args('content') content: string,
    @Context() context: GqlContext,
  ): Promise<PostModel> {
    return this.postsService.create(
      context.req.user!.userId,
      content,
      this.pubSub,
    );
  }

  @Subscription(() => PostModel, {
    resolve: (payload: { postCreated: PostModel }) => payload.postCreated,
  })
  postCreated() {
    return this.pubSub.asyncIterableIterator('postCreated');
  }
}
