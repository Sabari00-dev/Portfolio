import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { ContactMe } from '../Types/ContactMe';

@Injectable({
  providedIn: 'root'
})
export class ContactMeService {
  httpClient = inject(HttpClient);

  async sentMail(contactMe: ContactMe) {
    await lastValueFrom(this.httpClient.post<any>('https://portfolioservice-wl82.onrender.com/contact-me/sentmail', contactMe));
    // await lastValueFrom(this.httpClient.post<any>('http://localhost:8080/contact-me/sentmail', contactMe));
  }
}
