import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-model',
  imports: [FormsModule],
  templateUrl: './ng-model.html',
  styleUrl: './ng-model.css',
})
export class NgModel {
  username: string = "Developer Alex";
  isLoggedIn : boolean = true;
}
