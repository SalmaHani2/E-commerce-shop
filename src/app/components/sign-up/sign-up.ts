import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // 👈 استيراد RouterModule

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // 👈 أضفنا RouterModule
  templateUrl: './sign-up.html',
  styleUrls: ['./sign-up.css']
})
export class SignUpComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  isDarkMode: boolean = false;

  constructor(private router: Router) {}

  onSignup() {
    if (this.name && this.email && this.password) {
      console.log('Sign up with:', this.name, this.email, this.password);

      const toastEl = document.getElementById('signupToast');
      if (toastEl) {
        try {
          const toast = new (window as any).bootstrap.Toast(toastEl, { delay: 2000 });
          toast.show();

          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        } catch (error) {
          console.error('Error showing toast:', error);
          this.router.navigate(['/login']); 
        }
      } else {
        console.error('Toast element not found');
        this.router.navigate(['/login']); 
      }
    } else {
      console.log('Please fill in all fields');
    }
  }
}
