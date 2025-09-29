  import { Component } from '@angular/core';
import { CommonModule,  } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [ FormsModule, CommonModule ],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  contact = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    if(this.contact.name && this.contact.email && this.contact.message) {
      alert(`Thank you ${this.contact.name}! Your message has been sent.`);
      // Reset form
      this.contact = { name: '', email: '', message: '' };
    }
  }
}