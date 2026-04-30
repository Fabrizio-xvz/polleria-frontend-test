import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN — reemplaza FORMSPREE_FORM_ID con tu ID de Formspree
// 1. Ve a https://formspree.io  →  "New Form"
// 2. Copia el ID (ej: "xpwqjkzb") y pégalo aquí abajo
// ─────────────────────────────────────────────────────────────────────────────
const FORMSPREE_FORM_ID = 'xpwqjkzb'; // <-- reemplaza con tu ID real

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  private http = inject(HttpClient);

  formData = {
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    interes: '',
    mensaje: ''
  };

  isSubmitting = signal(false);
  isSubmitted  = signal(false);
  hasError     = signal(false);
  errorMessage = signal('');

  readonly interesLabels: Record<string, string> = {
    mayorista: 'Compra Mayorista',
    minorista: 'Compra Minorista',
    catalogo:  'Solicitar Catálogo',
    consulta:  'Consulta General',
    alianza:   'Alianza Comercial',
    otra:      'Otra',
  };

  onSubmit() {
    // Validación básica
    if (!this.formData.nombre.trim() ||
        !this.formData.email.trim() ||
        !this.formData.mensaje.trim()) {
      this.hasError.set(true);
      this.errorMessage.set('Por favor, completa todos los campos obligatorios (*).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.formData.email)) {
      this.hasError.set(true);
      this.errorMessage.set('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    this.hasError.set(false);
    this.isSubmitting.set(true);

    const payload = {
      Nombre:    this.formData.nombre,
      Email:     this.formData.email,
      Teléfono:  this.formData.telefono  || '—',
      Empresa:   this.formData.empresa   || '—',
      Interés:   this.interesLabels[this.formData.interes] || this.formData.interes || '—',
      Mensaje:   this.formData.mensaje,
      _replyto:  this.formData.email,
      _subject:  `Nueva consulta de ${this.formData.nombre} — TitiShop`,
    };

    this.http
      .post(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, payload, {
        headers: { Accept: 'application/json' }
      })
      .subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.isSubmitted.set(true);
          this.formData = {
            nombre: '', email: '', telefono: '',
            empresa: '', interes: '', mensaje: ''
          };
          // Oculta el mensaje de éxito tras 6 segundos
          setTimeout(() => this.isSubmitted.set(false), 6000);
        },
        error: (err) => {
          this.isSubmitting.set(false);
          this.hasError.set(true);

          // Formspree devuelve errores legibles en err.error.errors
          const detail = err?.error?.errors?.[0]?.message;
          this.errorMessage.set(
            detail
              ? `Error: ${detail}`
              : 'Hubo un problema al enviar el mensaje. Por favor, intenta de nuevo.'
          );
        }
      });
  }
}
