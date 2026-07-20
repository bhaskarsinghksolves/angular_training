import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child } from './child/child';
import { NgModel } from './ng-model/ng-model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Child, NgModel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exploreAngular');
}
