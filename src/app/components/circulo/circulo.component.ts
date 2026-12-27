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

import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
export class CirculoComponent {
  radio: number | null = null;
  resultado: number | null = null;
  mensajeError: string | null = null;

  calcularPerimetro(): void {
    this.resultado = null;
    this.mensajeError = null;

    // Validar radio positivo y válido
    if (this.radio === null || !Number.isFinite(this.radio) || this.radio <= 0) {
      this.mensajeError = 'Ingresa un radio válido mayor que cero.';
      return;
    }

    // Calcular perímetro
    const circulo = new Circulo(this.radio);
    this.resultado = circulo.calcularPerimetro();
  }
}
