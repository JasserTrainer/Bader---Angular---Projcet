import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { VMDonation } from '../Models-Data-Object/VMDonation';
import { VMMassage } from '../Models-Data-Object/VMMassage';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class CharityServiceService {
  headersWithToken:String|any="";
  events:any[]=[];
  donation:any[]=[];
  answers:any[]=[];
  constructor(public http:HttpClient,public ngxSpinner:NgxSpinnerService,public toastr:ToastrService
    ,public router:Router) { }


    InsertService(donation: any) {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.post('http://localhost:56209/api/Charity/InsertService', donation,header).subscribe((res: any) => {
        if (res) {
          this.toastr.success('Done');
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }
    InsertAddress(donation: any) {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'token':this.headersWithToken
        })
      }
      this.http.post('http://localhost:56209/api/Charity/InsertAddress', donation,header).subscribe((res: any) => {
        if (res) {
          this.toastr.success('Done');
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }





    
    InsertDonatation(donation: any) {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.post('http://localhost:56209/api/Charity/InsertDonationCampaign', donation,header).subscribe((res: any) => {
        if (res) {
          this.toastr.success('Completed');
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }

    InsertEvents(object: any) {
      this.headersWithToken=localStorage.getItem('token')
      var header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.post('http://localhost:56209/api/Charity/InsertNewInitiative', object,header).subscribe((res: any) => {
        if (res) {
          this.toastr.success('Done');
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }

    GetUserAnswers(eventId: any) {
      this.headersWithToken=localStorage.getItem('token')
      const header = {
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Charity/GetUserSuerviesAnswer?eventId='+eventId,header).subscribe((res: any) => {
        if (res) {
         this.answers=res;
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }
    GetEvents(id:number) {
      this.headersWithToken=localStorage.getItem('token')
      const header = {
        headers: new HttpHeaders({
          'Content-Type':  'text',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Charity/FetchEvents?charityId='+id,header).subscribe((res: any) => {
        if (res) {
          this.events=res;
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
        console.log("Sootytyy")
        //console.log(error)
      })
    }
    GetDonation(id:number){
      this.headersWithToken=localStorage.getItem('token')
      const header = {
        headers: new HttpHeaders({
          'Content-Type':  'text',
          'token':this.headersWithToken
          })
      }
      this.http.get('http://localhost:56209/api/Charity/FetchCampagin?charityId='+id,header).subscribe((res: any) => {
        if (res) {
          this.donation=res;
        } else {
          this.toastr.error('Something Went Wrong')
        }
  
      }, (error) => {
        this.toastr.error('Cannot Complete Operation')
      })
    }
}
