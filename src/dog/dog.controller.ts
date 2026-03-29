/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, Get, Req, Res } from '@nestjs/common'
import { Request, Response } from 'express'
import { DogService } from './dog.service'

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}
  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

  @Get('introduce/:id/:itemId')
  public introduce(@Req() request: Request, @Res() response: Response): void {
    console.log('Request params:', request.params);
    console.log('Request query:', request.query);

    const result = this.dogService.introduce();
    response.status(200).send(result);
  }
}
