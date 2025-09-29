import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, RouterModule, RouterOutlet, HttpClientModule, FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // 📧 Newsletter subscribe
  subscribeNewsletter() {
    alert('Subscribed successfully! 🎉');
  }
}
