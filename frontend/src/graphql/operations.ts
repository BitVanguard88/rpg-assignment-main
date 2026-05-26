import gql from 'graphql-tag'

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      accessToken
      user {
        id
        email
      }
    }
  }
`

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      user {
        id
        email
      }
    }
  }
`

export const ME = gql`
  query Me {
    me {
      id
      email
    }
  }
`

export const POSTS = gql`
  query Posts {
    posts {
      id
      content
      createdAt
      author {
        id
        email
      }
    }
  }
`

export const CREATE_POST = gql`
  mutation CreatePost($content: String!) {
    createPost(content: $content) {
      id
      content
      createdAt
      author {
        id
        email
      }
    }
  }
`

export const POST_CREATED = gql`
  subscription PostCreated {
    postCreated {
      id
      content
      createdAt
      author {
        id
        email
      }
    }
  }
`
