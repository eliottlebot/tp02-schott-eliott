import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RecapFormComponent } from '../recap-form/recap-form.component';

@Component({
  selector: 'app-signup-form',
  imports: [FormsModule, ReactiveFormsModule, FormsModule, RecapFormComponent],
  templateUrl: './signup-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupFormComponent implements OnInit {
  @Input() formTitle: string = 'Créer un compte';
  showRecap: boolean = false;

  signupFormGroup: FormGroup = new FormGroup({});

  ngOnInit(): void {
    this.signupFormGroup = new FormGroup({
      login: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
      confirmPassword: new FormControl('', Validators.required),
      name: new FormControl(''),
      firstname: new FormControl(''),
      mailAddress: new FormControl('', Validators.required),
    });
  }

  onSubmit(): void {
    if (!this.checkFormData()) {
      alert('Please fill in all required fields.');
      return;
    }
    this.showRecap = true;
  }

  handleResetForm(): void {
    this.signupFormGroup.reset();
    this.showRecap = false;
  }

  checkFormData(): boolean {
    return (
      this.signupFormGroup.value.login &&
      this.signupFormGroup.value.password &&
      this.signupFormGroup.value.confirmPassword &&
      this.signupFormGroup.value.mailAddress
    );
  }
}
