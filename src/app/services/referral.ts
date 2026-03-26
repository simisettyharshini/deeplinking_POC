import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReferralService {

  BASE = "http://localhost:3000";

  constructor(private http: HttpClient) {}

  getCID(cid:string){
    return this.http.get(`${this.BASE}/get-cid/${cid}`);
  }

}
