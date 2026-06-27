import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { DxButtonModule, DxSelectBoxModule, DxTextBoxModule } from 'devextreme-angular';
import { Contact } from '../contact.model';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [
    CommonModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxButtonModule
  ],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent implements OnChanges {
  @Input() contact: Contact | null = null;
  @Input() isCreateMode = true;
  @Input() stateList: string[] = [];

  @Output() save = new EventEmitter<Contact>();
  @Output() cancel = new EventEmitter<void>();

  formData: Contact = this.getEmptyContact();
  isEditable = true;

  ngOnChanges(): void {
    if (this.contact) {
      this.formData = { ...this.contact };
      this.isEditable = false;
    } else {
      this.formData = this.getEmptyContact();
      this.isEditable = true;
    }
  }

  getEmptyContact(): Contact {
    return {
      id: 0,
      name: '',
      email: '',
      phone: '',
      street: '',
      state: '',
      postcode: '',
      description: ''
    };
  }

  enableEdit(): void {
    this.isEditable = true;
  }

  submit(): void {
    if (this.isFormValid()) {
      this.save.emit(this.formData);
    }
  }

  isFormValid(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const numberRegex = /^[0-9]+$/;

    return (
      this.formData.name.trim() !== '' &&
      emailRegex.test(this.formData.email) &&
      numberRegex.test(this.formData.phone) &&
      this.formData.street.trim() !== '' &&
      this.formData.state.trim() !== '' &&
      numberRegex.test(this.formData.postcode)
    );
  }
}