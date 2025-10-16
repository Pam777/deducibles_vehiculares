import { Injectable } from '@nestjs/common';
import constants from './Utils/constants';

@Injectable()
export class AppService {
  ObtenerDeducible(texto: string): string {
    const exp = /(\d+(\.\d+)?)%/;
    const match = exp.exec(texto);
    const deducible = match ? match[1].replace('.00', '') : '';
    return deducible;
  }

  ObtenerCopago(texto: string, moneda: string): string {
    const exp = moneda === 'USD' ? /US\$\s*(\d+)/ : /S\/\.\s*(\d+)/;
    const match = exp.exec(texto.toUpperCase());
    const copago = match ? match[1].trim() : '';
    return copago;
  }

  ObtenerMoneda(texto: string): string {
    const isDolar = texto.toUpperCase().includes('US$');
    const moneda = isDolar ? 'USD' : 'PEN';
    return moneda;
  }

  ObtenerTipo(texto: string): string {
    const isMulti = texto.toUpperCase().includes('MULTIMARCA');
    const Tipo = isMulti ? 'Multimarca' : 'NO TIPO';
    return Tipo;
  }

  ObtenerMarca(texto: string): string {
    texto = texto.toUpperCase();
    console.log(texto);
    const exp = /MARCA\s([A-Za-z\s,]+)(?=:)/g;
    const existeMarca = texto.match(exp);
    console.log(existeMarca);
    const marca = existeMarca
      ? existeMarca[0].replace('MARCA ', '')
      : 'NO MARCA';
    return marca;
  }

  ObtenerTaller(texto: string): string {
    const upperTexto = texto.toUpperCase();
    const existeAfiliada = constants.noTalleres.some((noTaller) =>
      upperTexto.includes(noTaller),
    );
    if (existeAfiliada) {
      return 'NO TALLER';
    }
    const exp = /talleres\s+([A-Za-z\s]+)/i;
    const match = exp.exec(texto);
    if (match && match[1]) {
      return match[1].trim();
    }
    return 'NO TALLER';
  }

  ObtenerDatosDeducible(linea: string, datos: any[]): any[] {
    console.log('Deducible');
    console.log(linea);
    const deducible = this.ObtenerDeducible(linea);
    const moneda = this.ObtenerMoneda(linea);
    const copago = this.ObtenerCopago(linea, moneda);
    const tipo = this.ObtenerTipo(linea);
    const marca = this.ObtenerMarca(linea);
    const taller = this.ObtenerTaller(linea);
    datos.push({ deducible, copago, moneda, tipo, marca, taller });
    return datos;
  }

  ObtenerDatosDeducibles(texto: string): any[] {
    console.log('ObtenerDeducibles');
    console.log(texto);
    const lineas = texto.split('\n');
    const clausula = 'VEH';
    const datos = [];
    if (texto.includes(clausula)) {
      this.ObtenerDatosDeducible(lineas[1], datos);
    } else {
      const linDeducibles = lineas.filter((lin) =>
        lin.toUpperCase().includes('TALLERES'),
      );
      console.log(linDeducibles);
      for (const linea of linDeducibles) {
        this.ObtenerDatosDeducible(linea, datos);
      }
    }
    return datos;
  }
}
