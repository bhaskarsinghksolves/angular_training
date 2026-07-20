import { Component } from '@angular/core';
import { Grandchild } from '../grandchild/grandchild';

@Component({
  selector: 'app-child',
  imports: [Grandchild],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  name: string = "interpation";
  
}
