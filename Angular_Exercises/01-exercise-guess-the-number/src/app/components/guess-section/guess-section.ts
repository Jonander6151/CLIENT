import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-section',
  imports: [FormsModule],
  templateUrl: './guess-section.html',
  styleUrl: './guess-section.css',
})
export class GuessSection {
  isVisible: boolean = true;
  sentNumber: number = 0;
  selectedNumber: number=0;
  start(){
    this.isVisible=false;
    this.selectedNumber = Math.floor(Math.random() * 101);
    alert("The secret number is:"+ this.selectedNumber);
  }
  check(){
    if(this.sentNumber < 0 || this.sentNumber > 100){
      
    }
  }
}
