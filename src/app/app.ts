import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Action } from 'rxjs/internal/scheduler/Action';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  counter: number = 0;
  
  // incrementcount() {
    
  //     this.counter++;
    
    
  // }
  // resetcounter() {
  //   this.counter = 0;
  // }
  // subtractcounter() {
  //   if (this.counter > 0) {
  //     this.counter--;
  //   }
  // }
  manipulation(action : string) {
    if (action == 'add') {
      this.counter++;
    }
     if (action == 'subs') {
      if (this.counter > 0) {
            this.counter--;
      }
    }
     if (action == 'reset') {
      this.counter=0;
    }
    
  }
}
