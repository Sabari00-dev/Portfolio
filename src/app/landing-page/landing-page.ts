import { CommonModule } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';
import { ContactMeService } from '../Services/contact-me';
import { ContactMe } from '../Types/ContactMe';
import { errorContext } from 'rxjs/internal/util/errorContext';

@Component({
  selector: 'app-landing-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
  providers: [ContactMeService]
})
export class LandingPage {

  mail_service_id: string = 'service_62294ks';
  mail_template_id: string = 'template_fnh4j6q';
  mail_public_key: string = 'Fs5DQGzSl5XBd0Ta1';

  isSticky = false;
  isSelection = true;

  contact_name: string = '';
  contact_mobile_no: string = '';
  contact_message: string = '';
  contact_mail: string = '';

  contactMeService = inject(ContactMeService);

  @HostListener('window:scroll')
  toScroll() {
    const postY = window.scrollY;
    this.isSticky = postY > 50;
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  submit() {
    if (!this.contact_name || !this.contact_message || !this.contact_mobile_no) {
      alert('Enter Valid Details');
      return;
    }
    let value: ContactMe = {
      name: this.contact_name,
      email: this.contact_mail,
      message: this.contact_message,
      mobileno: this.contact_mobile_no
    };
    this.contactMeService.sentMail(value).then((res) => {
      this.contact_mail = '';
      this.contact_message = '';
      this.contact_mobile_no = '';
      this.contact_name = '';
      alert('Contact request sends successfully..!');
    }).catch((err) => {
      console.error('ERROR :', err);
    });

    // emailjs.send(this.mail_service_id, this.mail_template_id, {
    //   title: 'Contact Us From Portfolio',
    //   name: this.contact_name,
    //   mobileno: this.contact_mobile_no + ' | ' + this.contact_mail,
    //   message: this.contact_message,

    // }, this.mail_public_key).then(() => {
    //   this.contact_mail = '';
    //   this.contact_message = '';
    //   this.contact_mobile_no = '';
    //   this.contact_name = '';
    //   alert('Your contact request has been sent successfully.');
    // }).catch((error) => alert('Failed to send your request' + error.text));

  }

  grabCV() {
    window.open('assets/cv/resume.pdf', '_blank');
  }
}
