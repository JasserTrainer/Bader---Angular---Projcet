import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { UserServiceService } from 'src/app/Services/user-service.service';
import {ViewChild} from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
   email:string="";
   password:string="";
   curentEmail:string="";
   NewPassword:string="";
   symp:number=0;
  chars:number=0;
  nums:number=0;
   @ViewChild('subscribeModel', { static: false }) childModal?: ModalDirective;
   constructor(public service: UserServiceService,public tostar:ToastrService) { }

  ngOnInit(): void {
  }

  LoginAsCharity(){
    if(this.email=="" && this.password==""){
      this.tostar.warning('Please Enter Data')
    }else{
      const login={
        email:this.email,
        password:this.password
      }
      this.service.Login(login);
    }
  
  }
  ShowDialog(){
    this.childModal?.show()
  }

  ResetPassword(){
    if(this.curentEmail==undefined &&  this.NewPassword==undefined){
        this.tostar.warning('please Enter All Required Data')
      }else{
        if(this.CheckPassword()){
          const oi={
            email:this.curentEmail,
            password:this.NewPassword
          }
          this.curentEmail="";
          this.NewPassword="";
          this.childModal?.hide()
          this.service.ResetPassword(oi);
        }
       
      }
  }

  CheckPassword():boolean{
    if(this.NewPassword !=undefined){
      for(let i=0;i<this.NewPassword.length;i++){
        if(this.NewPassword.charCodeAt(i)>=32 && this.NewPassword.charCodeAt(i)<=47){
          this.symp++;
         
        }else if(this.NewPassword.charCodeAt(i)>=65 && this.NewPassword.charCodeAt(i)<=90){
          this.chars++;
          
        }
        else if(this.NewPassword.charCodeAt(i)>=97 && this.NewPassword.charCodeAt(i)<=122){
          this.chars++;
         
        }else if(this.NewPassword.charCodeAt(i)>=48 && this.NewPassword.charCodeAt(i) <=57){
          this.nums++;
        
        }else{
          this.symp++;
        }
      }
      if(this.symp>=2 && this.chars >=3 && this.nums >=2){
        return true;
      }else{
        this.tostar.warning('please Enter Password With 2 Symbol and 3 character and 2 number')
        return false;
      }
    }
    return false;
    
  }

  CloseModel(){
    this.childModal?.hide()
  }



}
