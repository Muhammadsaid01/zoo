import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getDetail(): string {
    return 'This is the detail page. Welcome to the NestJS application!';
  }
}
