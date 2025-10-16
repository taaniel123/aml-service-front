import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SanctionService, SanctionedPerson } from './services/sanction.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  nameToCheck = '';
  newName = '';
  checkResult: boolean | null = null;
  sanctionedList: SanctionedPerson[] = [];
  editingId: number | null = null;
  editValue = '';

  constructor(private sanctionService: SanctionService) {
    this.loadAll();
  }

  trackById(_index: number, item: SanctionedPerson) {
    return item.id;
  }

  loadAll(): void {
    this.sanctionService.getAll().subscribe(list => this.sanctionedList = list);
  }

  checkName(): void {
    const name = this.nameToCheck.trim();
    if (!name) return;
    this.sanctionService.checkName(name).subscribe(result => this.checkResult = result);
  }

  addName(): void {
    const name = this.newName.trim();
    if (!name) return;
    this.sanctionService.add(name).subscribe(id => {
      this.sanctionedList = [...this.sanctionedList, { id, name }];
      this.newName = '';
    });
  }

  deleteName(id: number): void {
    this.sanctionService.delete(id).subscribe(() => {
      this.sanctionedList = this.sanctionedList.filter(p => p.id !== id);
    });
  }

  startEdit(person: SanctionedPerson): void {
    this.editingId = person.id;
    this.editValue = person.name;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editValue = '';
  }

  applyEdit(): void {
    if (this.editingId === null) return;
    const name = this.editValue.trim();
    if (!name) return;
    const id = this.editingId;
    this.sanctionService.update(id, name).subscribe(() => {
      this.sanctionedList = [...this.sanctionedList, { id, name }];
      this.cancelEdit();
      this.loadAll();
    });
  }
}
