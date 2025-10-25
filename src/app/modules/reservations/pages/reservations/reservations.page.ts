import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import {
  CardComponent,
  BadgeComponent,
  ButtonComponent,
  InputComponent,
  ModalComponent,
  SelectComponent,
} from '../../../../shared/components/index';

interface Reservation {
  id: number;
  space: string;
  resident: string;
  unit: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  guests?: number;
}

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CardComponent,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
    ModalComponent,
    SelectComponent,
  ],
  template: `
    <div class="space-y-8">
      <section class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-secondary">Reservations</h1>
          <p class="text-gray-600 mt-1">Book and manage shared spaces</p>
        </div>
        <app-button variant="primary" size="lg" (click)="openBookingModal()">
          New Reservation
        </app-button>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Total Reservations</p>
          <p class="text-3xl font-bold text-secondary mt-2">{{ reservations.length }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Confirmed</p>
          <p class="text-3xl font-bold text-green-600 mt-2">{{ getConfirmedCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Pending</p>
          <p class="text-3xl font-bold text-yellow-600 mt-2">{{ getPendingCount() }}</p>
        </div>

        <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <p class="text-sm text-gray-600 font-medium">Available Spaces</p>
          <p class="text-3xl font-bold text-blue-600 mt-2">{{ spaces.length }}</p>
        </div>
      </section>

      <section class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div class="flex gap-4 mb-6">
          <button
            (click)="viewMode.set('calendar')"
            [class]="
              'px-4 py-2 rounded-lg font-medium transition-colors ' +
              (viewMode() === 'calendar'
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200')
            "
          >
            📅 Calendar
          </button>
          <button
            (click)="viewMode.set('list')"
            [class]="
              'px-4 py-2 rounded-lg font-medium transition-colors ' +
              (viewMode() === 'list'
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200')
            "
          >
            📋 List
          </button>
        </div>

        <div *ngIf="viewMode() === 'calendar'" class="space-y-4">
          <div class="grid grid-cols-7 gap-2">
            <div
              *ngFor="let day of ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']"
              class="text-center font-semibold text-sm text-gray-600 py-2"
            >
              {{ day }}
            </div>
            <div
              *ngFor="let date of calendarDates"
              class="border border-gray-200 rounded p-2 min-h-24 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <p class="text-sm font-semibold text-secondary">{{ date }}</p>
              <div *ngIf="getReservationsForDate(date)" class="mt-2 space-y-1">
                <div
                  *ngFor="let res of getReservationsForDate(date)"
                  class="text-xs bg-primary text-white px-2 py-1 rounded truncate"
                >
                  {{ res.space }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="viewMode() === 'list'" class="space-y-4">
          <div class="flex gap-4 flex-col md:flex-row">
            <app-input type="text" placeholder="Search by space or resident..." class="flex-1" />
            <select
              class="px-4 py-2.5 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Spaces</option>
              <option *ngFor="let space of spaces" [value]="space">{{ space }}</option>
            </select>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="bg-gray-50 border-b border-gray-200">
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Space</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Resident</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Date</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Time</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Guests</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Status</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-secondary">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  *ngFor="let reservation of reservations"
                  class="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-3 text-sm text-gray-700 font-medium">
                    {{ reservation.space }}
                  </td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ reservation.resident }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ reservation.date }}</td>
                  <td class="px-6 py-3 text-sm text-gray-700">
                    {{ reservation.startTime }} - {{ reservation.endTime }}
                  </td>
                  <td class="px-6 py-3 text-sm text-gray-700">{{ reservation.guests || '-' }}</td>
                  <td class="px-6 py-3 text-sm">
                    <app-badge [variant]="getStatusVariant(reservation.status)" size="sm">
                      {{ reservation.status | uppercase }}
                    </app-badge>
                  </td>
                  <td class="px-6 py-3 text-sm">
                    <button
                      (click)="editReservation(reservation)"
                      class="text-primary hover:text-primary/80 font-medium"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <app-modal
        [isOpen]="showBookingModal()"
        title="Make a Reservation"
        confirmText="Confirm Booking"
        (closed)="showBookingModal.set(false)"
        (confirmed)="submitBooking()"
      >
        <form [formGroup]="bookingForm" class="space-y-4">
          <app-select
            formControlName="space"
            label="Select Space"
            placeholder="Choose a space"
            [options]="spaceOptions"
            required
          />

          <app-input
            formControlName="resident"
            type="text"
            label="Resident Name"
            placeholder="Your name"
            required
          />

          <app-input
            formControlName="unit"
            type="text"
            label="Unit Number"
            placeholder="Unit number"
            required
          />

          <app-input formControlName="date" type="date" label="Date" required />

          <div class="grid grid-cols-2 gap-4">
            <app-input
              formControlName="startTime"
              type="time"
              label="Start Time"
              [required]="true"
            />
            <app-input formControlName="endTime" type="time" label="End Time" [required]="true" />
          </div>

          <app-input
            formControlName="guests"
            type="number"
            label="Number of Guests"
            placeholder="0"
          />
        </form>
      </app-modal>
    </div>
  `,
})
export class ReservationsPage {
  showBookingModal = signal(false);
  viewMode = signal<'calendar' | 'list'>('list');
  bookingForm: FormGroup;

  spaces = ['Community Room', 'Gym', 'Pool', 'Party Room', 'Lounge', 'Tennis Court'];

  spaceOptions = this.spaces.map((s) => ({ value: s, label: s }));

  calendarDates = Array.from({ length: 35 }, (_, i) => i + 1);

  reservations: Reservation[] = [
    {
      id: 1,
      space: 'Community Room',
      resident: 'John Smith',
      unit: '101',
      date: '2024-12-15',
      startTime: '18:00',
      endTime: '21:00',
      status: 'confirmed',
      guests: 30,
    },
    {
      id: 2,
      space: 'Pool',
      resident: 'Sarah Johnson',
      unit: '205',
      date: '2024-12-16',
      startTime: '10:00',
      endTime: '12:00',
      status: 'confirmed',
      guests: 5,
    },
    {
      id: 3,
      space: 'Gym',
      resident: 'Mike Davis',
      unit: '312',
      date: '2024-12-17',
      startTime: '06:00',
      endTime: '08:00',
      status: 'pending',
      guests: 2,
    },
    {
      id: 4,
      space: 'Party Room',
      resident: 'Emily Brown',
      unit: '107',
      date: '2024-12-20',
      startTime: '19:00',
      endTime: '23:00',
      status: 'confirmed',
      guests: 50,
    },
    {
      id: 5,
      space: 'Tennis Court',
      resident: 'James Wilson',
      unit: '220',
      date: '2024-12-18',
      startTime: '15:00',
      endTime: '16:00',
      status: 'confirmed',
    },
  ];

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
      space: ['', Validators.required],
      resident: ['', Validators.required],
      unit: ['', Validators.required],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      guests: [null],
    });
  }

  openBookingModal(): void {
    this.showBookingModal.set(true);
  }

  submitBooking(): void {
    if (this.bookingForm.valid) {
      console.log('Booking form:', this.bookingForm.value);
      this.bookingForm.reset();
      this.showBookingModal.set(false);
    }
  }

  editReservation(reservation: Reservation): void {
    // TODO: Implement edit functionality
    console.log('Edit reservation:', reservation);
  }

  getConfirmedCount(): number {
    return this.reservations.filter((r) => r.status === 'confirmed').length;
  }

  getPendingCount(): number {
    return this.reservations.filter((r) => r.status === 'pending').length;
  }

  getReservationsForDate(date: number): Reservation[] {
    return this.reservations.filter((r) => {
      const d = new Date(r.date).getDate();
      return d === date;
    });
  }

  getStatusVariant(status: string): any {
    const variants: { [key: string]: any } = {
      confirmed: 'success',
      pending: 'warning',
      cancelled: 'danger',
    };
    return variants[status] || 'secondary';
  }
}
