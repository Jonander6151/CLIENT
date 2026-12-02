import { Component } from '@angular/core';

@Component({
  selector: 'app-counter-section',
  imports: [],
  templateUrl: './counter-section.html',
  styleUrl: './counter-section.css',
})
export class CounterSection {
  count=0;
  increase() {
    this.count++;
  }

  reset(){
    this.count=0;
  }

  decrease(){
    this.count--;
  }
  
}