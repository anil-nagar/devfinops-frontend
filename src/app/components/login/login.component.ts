import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  // Hardcoded credentials
  readonly validUser = '1';
  readonly validPass = '1';

  constructor(private router: Router) {}

  onSubmit() {
    if (this.username === this.validUser && this.password === this.validPass) {
      // Clear error and redirect to dashboard
      this.error = '';
      this.router.navigate(['/']);
    } else {
      this.error = 'Invalid username or password';
    }
  }
}
