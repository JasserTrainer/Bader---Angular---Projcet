import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { VMCharity } from 'src/app/Models-Data-Object/VMCharity';
import { UserServiceService } from 'src/app/Services/user-service.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  charity:VMCharity=new VMCharity();
  constructor(public service: UserServiceService,public tostar:ToastrService) { }
  symp:number=0;
  chars:number=0;
  nums:number=0;
  files: any[]=[];
  ngOnInit(): void {
  }
  CheckPassword():boolean{
    if(this.charity.password !=undefined){
      for(let i=0;i<this.charity.password.length;i++){
        if(this.charity.password.charCodeAt(i)>=32 && this.charity.password.charCodeAt(i)<=47){
          this.symp++;
         
        }else if(this.charity.password.charCodeAt(i)>=65 && this.charity.password.charCodeAt(i)<=90){
          this.chars++;
          
        }
        else if(this.charity.password.charCodeAt(i)>=97 && this.charity.password.charCodeAt(i)<=122){
          this.chars++;
         
        }else if(this.charity.password.charCodeAt(i)>=48 && this.charity.password.charCodeAt(i) <=57){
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
  Register(){
    if(this.charity.email==undefined && this.charity.name==undefined && this.charity.password==undefined
      && this.charity.Phone==undefined){
        this.tostar.warning('please Enter All Required Data')
      }else{
        if(this.CheckPassword()){
          console.log(this.charity)
          this.service.RegisterNewCharity(this.charity);
        }else{
          this.tostar.warning('please Enter All Required Data As Requested Format')
        }
       
      }
  }
  imageSrc: string="";
  onFileChange(event: any) {
    const reader = new FileReader();
  
    if (event.target.files && event.target.files.length) {
      const [file] = event.target.files;
      reader.readAsDataURL(file);
  
      reader.onload = () => {
        this.charity.image = reader.result as string;
        
      };
    }
  }
  onFileVidoChange(event: any) {
    const reader = new FileReader();
  
    if (event.target.files && event.target.files.length) {
      const [file] = event.target.files;
      reader.readAsDataURL(file);
  
      reader.onload = () => {
        this.charity.video = reader.result as string;
      };
    }
  }
  }

