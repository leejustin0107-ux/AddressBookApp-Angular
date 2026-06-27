import { Injectable } from '@angular/core';
import { Contact } from './contact.model';

@Injectable({
  providedIn: 'root'
})
export class AddressBookService {
  private contacts: Contact[] = [
    {
      id: 1,
      name: 'Justin Lee',
      email: 'justin@example.com',
      phone: '0123456789',
      street: 'Jalan Example',
      state: 'Selangor',
      postcode: '47500',
      description: 'Sample contact'
    }
  ];

  stateList: string[] = [
    'Selangor',
    'Kuala Lumpur',
    'Penang',
    'Johor',
    'Sabah',
    'Sarawak'
  ];

  getContacts(): Contact[] {
    return this.contacts;
  }

  insert(contact: Contact): void {
    contact.id = Date.now();
    this.contacts.push(contact);
  }

  update(contact: Contact): void {
    const index = this.contacts.findIndex(c => c.id === contact.id);
    if (index !== -1) {
      this.contacts[index] = contact;
    }
  }

  delete(id: number): void {
    this.contacts = this.contacts.filter(c => c.id !== id);
  }
}