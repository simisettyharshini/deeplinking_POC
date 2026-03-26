import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReferralService } from '../services/referral';

@Component({
  selector: 'app-install',
  templateUrl: './install.page.html',
  standalone: false,
})
export class InstallPage implements OnInit {

  cid:any;
  data:any;

  constructor(
    private route:ActivatedRoute,
    private service:ReferralService
  ){}

  ngOnInit(){

    this.route.queryParams.subscribe(params=>{

      this.cid = params["cid"];

      if(this.cid){
        this.load();
      }

    });

  }

  load(){
    this.service.getCID(this.cid)
    .subscribe(res=>{
      this.data = res;
    });
  }

}
