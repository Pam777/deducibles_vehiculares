import { Controller, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('ObtenerDeducibles')
  async ObtenerDatosDeducibles(@Body('payload') payload: { text: string }) {
    const resultado = this.appService.ObtenerDatosDeducibles(payload.text);
    return { payload: resultado };
  }
}
