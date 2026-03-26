import { Component } from '@angular/core';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: false, 
})
export class HomePage {

  referralLink = "https://basally-unimmunized-bryan.ngrok-free.dev/r/USER123";

  async shareLink(){

    await Share.share({
      title:"Join App",
      text:"Join using my referral link",
      url:this.referralLink,
      dialogTitle:"Share Link"
    });

  }
}
