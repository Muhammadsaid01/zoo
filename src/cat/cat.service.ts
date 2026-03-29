import { Injectable } from '@nestjs/common'

@Injectable()
export class CatService {
  public getHello(): string {
    return 'Hello from CatService!';
  }

  public introduce(): string {
    return 'My name is Tom, I am a cat!';
  }
}
