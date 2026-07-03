import { Component, computed, inject, Injector, input, OnInit, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule, NgxMaskDirective],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent implements OnInit {
  private injector = inject(Injector);
  control = input.required<FormControl>();
  label = input<string>();

  private formStatus!: Signal<unknown>;

  ngOnInit() {
    this.formStatus = toSignal(this.control().statusChanges, { injector: this.injector });
  }

  hasErrors = computed(() => {
    this.formStatus(); // Subscribe to form status changes
    return this.formStatus() === 'INVALID';
  });
}
