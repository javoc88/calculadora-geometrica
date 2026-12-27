import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonImg,
  IonText,
} from '@ionic/angular';

import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonImg,
    IonText,
  ],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  resultado: number | null = null;
  intentoCalculo = false;
  mensajeError: string | null = null;

  calcularPerimetro(): void {
    this.intentoCalculo = true;
    this.resultado = null;
    this.mensajeError = null;

    // Validar que los campos tengan valores positivos
    if (
      this.ladoA === null ||
      this.ladoB === null ||
      this.ladoC === null ||
      !Number.isFinite(this.ladoA) ||
      !Number.isFinite(this.ladoB) ||
      !Number.isFinite(this.ladoC) ||
      this.ladoA <= 0 ||
      this.ladoB <= 0 ||
      this.ladoC <= 0
    ) {
      this.mensajeError = 'Ingresa valores válidos mayores que cero.';
      return;
    }

    // Validar la desigualdad triangular
    if (
      this.ladoA + this.ladoB <= this.ladoC ||
      this.ladoA + this.ladoC <= this.ladoB ||
      this.ladoB + this.ladoC <= this.ladoA
    ) {
      this.mensajeError = 'Las medidas ingresadas no forman un triángulo.';
      return;
    }

    // Validar que los tres lados sean diferentes
    if (this.ladoA === this.ladoB || this.ladoA === this.ladoC || this.ladoB === this.ladoC) {
      this.mensajeError = 'Los tres lados deben tener medidas diferentes para formar un triángulo escaleno.';
      return;
    }

    // Calcular perímetro
    const triangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);

    this.resultado = triangulo.calcularPerimetro();
  }
}
