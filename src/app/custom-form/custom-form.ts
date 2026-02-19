import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-form.html',
  styleUrl: './custom-form.css',
})
export class CustomForm {
  form!: FormGroup;
  submitted = false;

  yearLevels = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      studentId: ['', [Validators.required, Validators.pattern(/^[0-9]{4}-[0-9]{4}$/)]], // 2026-1234
      email: ['', [Validators.required, Validators.email]],
      yearLevel: ['', Validators.required],
      terms: [false, Validators.requiredTrue],
    });
  }

  isInvalid(name: string): boolean {
    const c = this.form.get(name);
    return !!(c && c.touched && c.invalid);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted = true;
    console.log(this.form.value);
  }
}
