import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  formData = {
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    interes: '',
    mensaje: ''
  };

  isSubmitting = signal(false);
  isSubmitted = signal(false);
  hasError = signal(false);

  onSubmit() {
    if (!this.formData.nombre || !this.formData.email || !this.formData.mensaje) {
      this.hasError.set(true);
      return;
    }
    this.hasError.set(false);
    this.isSubmitting.set(true);

    // Simulate form submission
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.isSubmitted.set(true);
      this.formData = {
        nombre: '',
        email: '',
        telefono: '',
        empresa: '',
        interes: '',
        mensaje: ''
      };

      // Reset after 5 seconds
      setTimeout(() => {
        this.isSubmitted.set(false);
      }, 5000);
    }, 1500);
  }
}
