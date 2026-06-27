import { Component } from '@angular/core';
import { DxDataGridModule, DxPopupModule, DxButtonModule } from 'devextreme-angular';
import { AddressBookService } from '../address-book.service';
import { Contact } from '../contact.model';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    DxDataGridModule,
    DxPopupModule,
    DxButtonModule,
    ModalComponent
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {
  contacts: Contact[] = [];
  selectedContact: Contact | null = null;
  popupVisible = false;
  isCreateMode = true;

  constructor(public addressBookService: AddressBookService) {
    this.contacts = this.addressBookService.getContacts();
  }

  openCreatePopup(): void {
    this.selectedContact = null;
    this.isCreateMode = true;
    this.popupVisible = true;
  }

  onRowClick(e: any): void {
    if (e.rowType === 'data') {
      this.selectedContact = { ...e.data };
      this.isCreateMode = false;
      this.popupVisible = true;
    }
  }

  saveContact(contact: Contact): void {
    if (this.isCreateMode) {
      this.addressBookService.insert(contact);
    } else {
      this.addressBookService.update(contact);
    }

    this.contacts = [...this.addressBookService.getContacts()];
    this.popupVisible = false;
  }

  deleteContact(contact: Contact, event?: Event): void {
    event?.stopPropagation();

    const confirmed = confirm(`Are you sure you want to delete ${contact.name}?`);

    if (confirmed) {
      this.addressBookService.delete(contact.id);
      this.contacts = [...this.addressBookService.getContacts()];
    }
  }

  closePopup(): void {
    this.popupVisible = false;
  }

  getFullAddress(data: Contact): string {
    return `${data.street}, ${data.state}, ${data.postcode}`;
  }
}