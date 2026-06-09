import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'online-loan3';
   @ViewChild('LoanForm') LoanForm !: NgForm

  onloansubmit(){
    if(this.LoanForm.invalid){
      return this.LoanForm.control.markAllAsTouched()
    }
    console.log(this.LoanForm.value);
    this.LoanForm.reset()
  }

}
