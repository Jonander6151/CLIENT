import { Component } from '@angular/core';

@Component({
  selector: 'app-base',
  imports: [],
  templateUrl: './base.html',
  styleUrl: './base.css',
})
export class Base {
  showData=true;
  size=12;
  
  changeDataDisplay(){
    if(this.showData){
      this.showData=false;
    }else{
      this.showData=true;
    }
  }

  increaseSize(){
    this.size++;
    console.log(this.size);
  }

  decreaseSize(){
    this.size--;
    console.log(this.size);
  }
}
