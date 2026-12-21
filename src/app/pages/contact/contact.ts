import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScrollReveal } from '../../core/directives/scroll-reveal';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule,ScrollReveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  services = [
    'أنظمة الطاقة الشمسية',
    'محطات الطاقة للمصانع',
    'أنظمة تخزين الطاقة',
    'أنظمة الري بالطاقة الشمسية',
    'الاستشارات الهندسية',
    'الصيانة والدعم الفني',
    'أخرى'
  ];

  contactForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    company: new FormControl(''),
    phone: new FormControl('', [
      Validators.pattern(/^01[0125][0-9]{8}$/)
    ]),
    email: new FormControl('', [
      Validators.email
    ]),
    service: new FormControl('', [
      Validators.required
    ]),
    message: new FormControl('', [
      Validators.required,
      Validators.minLength(10)
    ])
  });

  submitForm(): void {

    this.contactForm.markAllAsTouched();

    const { phone, email } = this.contactForm.getRawValue();

    if (this.contactForm.invalid || (!phone?.trim() && !email?.trim())) {
      return;
    }

    console.log(this.contactForm.value);

  }

}