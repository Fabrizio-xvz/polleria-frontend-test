import { Component, OnInit, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css'
})
export class StatsComponent implements AfterViewInit {
  stats = [
    { value: 0, target: 100, suffix: '+', label: 'Productos Disponibles', icon: 'products' },
    { value: 0, target: 50, suffix: '+', label: 'Clientes Satisfechos', icon: 'clients' },
    { value: 0, target: 200, suffix: '+', label: 'Entregas Realizadas', icon: 'deliveries' },
    { value: 0, target: 6, suffix: '', label: 'Categorías de Productos', icon: 'categories' }
  ];

  private hasAnimated = false;

  ngAfterViewInit() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.animateCounters();
        }
      });
    }, { threshold: 0.3 });

    const section = document.getElementById('stats');
    if (section) {
      observer.observe(section);
    }
  }

  private animateCounters() {
    this.stats.forEach((stat, index) => {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;
      let current = 0;
      const increment = stat.target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.target) {
          stat.value = stat.target;
          clearInterval(timer);
        } else {
          stat.value = Math.floor(current);
        }
      }, stepDuration);
    });
  }
}
