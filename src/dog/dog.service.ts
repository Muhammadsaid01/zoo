import { Injectable } from '@nestjs/common'

@Injectable()
export class DogService {
  public getHello(): string {
    return 'Hello from DogService!';
  }

  public introduce(): string {
    return 'My name is Spike, I am a dog!';
  }
}
