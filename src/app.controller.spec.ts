import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import mocks from './Utils/mocks';
describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('AppController - ObtenerDatosDeducibles', () => {
    it('should return ObtenerDatosDeducibles - Patron Simple', async () => {
      const { texto } = mocks.obtenerDeduciblesSimple.request;
      const resultado = mocks.obtenerDeduciblesSimple.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Patron Alternativa solo clausula', async () => {
      const { texto } = mocks.obtenerDeduciblesPatronAlterClausula.request;
      const resultado = mocks.obtenerDeduciblesPatronAlterClausula.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Multiple', async () => {
      const { texto } = mocks.obtenerDeduciblesMultiple.request;
      const resultado = mocks.obtenerDeduciblesMultiple.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Multiple Ver Alt 1', async () => {
      const { texto } = mocks.obtenerDeduciblesMultipleV1.request;
      const resultado = mocks.obtenerDeduciblesMultipleV1.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Multiple Ver Alt 2', async () => {
      const { texto } = mocks.obtenerDeduciblesMultipleV2.request;
      const resultado = mocks.obtenerDeduciblesMultipleV2.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Multiple Taller Especif', async () => {
      const { texto } = mocks.obtenerDeduciblesMultTallerEspecif.request;
      const resultado = mocks.obtenerDeduciblesMultTallerEspecif.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Patron Combinado Taller', async () => {
      const { texto } = mocks.obtenerDeduciblesCombiTaller.request;
      const resultado = mocks.obtenerDeduciblesCombiTaller.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Patron Marcas', async () => {
      const { texto } = mocks.obtenerDeduciblesMarcas.request;
      const resultado = mocks.obtenerDeduciblesMarcas.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Patron Marcas Alternativo', async () => {
      const { texto } = mocks.obtenerDeduciblesMarcas.request;
      const resultado = mocks.obtenerDeduciblesMarcas.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
    it('should return ObtenerDatosDeducibles - Patron Marcas Alternativo Soles', async () => {
      const { texto } = mocks.obtenerDeduciblesMarcas.request;
      const resultado = mocks.obtenerDeduciblesMarcas.response;
      const ejecucion = await appController.ObtenerDatosDeducibles({
        text: texto,
      });
      expect(ejecucion).toEqual(resultado);
    });
  });
});
