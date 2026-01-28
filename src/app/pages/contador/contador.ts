import { Component } from '@angular/core';

@Component({
  selector: 'app-contador',
  standalone:true,
  imports: [],
  templateUrl: './contador.html',
  styleUrl: './contador.css',
})
export class ContadorComponent {
  count = 0;

  incrementar() {
    this.count++;
  }

  decrementar() {
    this.count--;
  }

}
