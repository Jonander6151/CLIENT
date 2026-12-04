import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-section',
  imports: [FormsModule],
  templateUrl: './guess-section.html',
  styleUrl: './guess-section.css',
})
export class GuessSection {
  isVisible = true;
  sentNumber = 0;
  selectedNumber =0;
  outMessage = "";
  tryes = 0;
  tryagain = false;
  index=0;
  status = false;
  failsAttempts=["white","white","white","white","white"];
  start(){
    this.isVisible=false;
    this.selectedNumber = Math.floor(Math.random() * 101);
    alert("The secret number is:"+ this.selectedNumber);
    this.failsAttempts=["white","white","white","white","white"];
    this.tryes=0;
  }
  check(){
    if(this.tryes==5){
       this.outMessage="You have lost the game! :(";
       this.tryagain;
    }else if((this.sentNumber < 0 || this.sentNumber > 100) && !this.status){
      this.outMessage="You must enter a number between 0 and 100!";
    }else if(this.sentNumber==this.selectedNumber && !this.status){
      this.outMessage="You have entered correctly the secret number! :)";
      this.failsAttempts[this.tryes]="green";
      this.status=true;
      this.tryagain=true;
    }else if(this.sentNumber<this.selectedNumber && !this.status){
      this.outMessage="The secret number is higher!";
      this.failsAttempts[this.tryes]="red";
      this.tryes++;
    }else if(this.sentNumber>this.selectedNumber && !this.status){
      this.outMessage="The secret number is lower!";
      this.failsAttempts[this.tryes]="red";
      this.tryes++;
    }
  }

  again(){
    this.isVisible=true;
  }
}
