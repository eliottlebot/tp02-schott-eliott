import { Component } from '@angular/core';
import { DeclarePollutionComponent } from '../components/declare-pollution/declare-pollution.component';

@Component({
  selector: 'app-root',
  imports: [DeclarePollutionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = 'Junk Junction';
}
