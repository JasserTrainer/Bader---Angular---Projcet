import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class AdminServiceService {


  joinRequests:any[]=[];
  subscriber:any=[]=[];
  massages:any[]=[];
  object:any={};
  headersWithToken:String|any="";
  constructor(public http:HttpClient,public ngxSpinner:NgxSpinnerService,public toastr:ToastrService
    ,public router:Router) { }

    ResponseToRequest(id:number,response:number) {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Authoraztion/ResponseToCharityAddingRequest?response='+response+
      "&charityId="+id+"",header).subscribe((res: any) => {
        if (res) {
          this.toastr.success('Done');
        } else {
          this.toastr.error('Failed')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }

    GetAllRequests() {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      //show spinner 
      this.http.get('http://localhost:56209/api/Admin/GetCharitiesJoinRequests',header).subscribe((res: any) => {
        if (res) {
            //hide spinner
          this.joinRequests=res;
        } else {
          //hide spinner 
          //show tostr
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }


    GetStatics() {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Admin/GetAllWebSiteStatics',header).subscribe((res: any) => {
        if (res) {
          this.object=res;
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }

    GetAllSubscriber() {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Admin/GetAllWebSiteSubscriberInformation',header).subscribe((res: any) => {
        if (res) {
          this.subscriber=res;
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }

    GetAllMassages() {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Admin/GetAllUserMessages',header).subscribe((res: any) => {
        if (res) {
          this.massages=res;
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }
  
}
