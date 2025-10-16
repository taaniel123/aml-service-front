import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { SanctionService, SanctionedPerson } from './services/sanction.service';
import { of } from 'rxjs';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;
  let service: jasmine.SpyObj<SanctionService>;

  beforeEach(() => {
    service = jasmine.createSpyObj('SanctionService', ['getAll', 'checkName', 'add', 'delete']);
    service.getAll.and.returnValue(of([{ id: 1, name: 'Alice' }]));

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: SanctionService, useValue: service }]
    });

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load list on construction', () => {
    expect(service.getAll).toHaveBeenCalledTimes(1);
    expect(component.sanctionedList.length).toBe(1);
  });

  it('trackById should return item id', () => {
    const person: SanctionedPerson = { id: 7, name: 'Bob' };
    expect(component.trackById(0, person)).toBe(7);
  });

  it('checkName should call service when non-empty trimmed', () => {
    service.checkName.and.returnValue(of(true));
    component.nameToCheck = ' Alice ';
    component.checkName();
    expect(service.checkName).toHaveBeenCalledWith('Alice');
    expect(component.checkResult).toBe(true);
  });

  it('checkName should not call service when empty', () => {
    component.nameToCheck = '   ';
    component.checkName();
    expect(service.checkName).not.toHaveBeenCalled();
  });

  it('addName should add new entry and reset newName', () => {
    service.add.and.returnValue(of(42));
    component.newName = ' Charlie ';
    component.addName();
    expect(service.add).toHaveBeenCalledWith('Charlie');
    expect(component.sanctionedList.some(p => p.id === 42 && p.name === 'Charlie')).toBeTrue();
    expect(component.newName).toBe('');
  });

  it('addName should not call service on empty', () => {
    component.newName = '   ';
    component.addName();
    expect(service.add).not.toHaveBeenCalled();
  });

  it('deleteName should remove item after service resolves', () => {
    service.delete.and.returnValue(of(void 0));
    const existingId = component.sanctionedList[0].id;
    component.deleteName(existingId);
    expect(service.delete).toHaveBeenCalledWith(existingId);
    expect(component.sanctionedList.find(p => p.id === existingId)).toBeUndefined();
  });
});
