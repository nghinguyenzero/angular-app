import { Component, input, output } from '@angular/core';
import { NgClass, DatePipe } from '@angular/common';
import { Task } from '../../../../shared/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgClass, DatePipe],
  templateUrl: './task-list.html',
})
export class TaskListComponent {
  tasks = input.required<Task[]>();
  taskToggle = output<string>();
  taskDelete = output<string>();

  readonly priorityClass: Record<string, string> = {
    low: 'bg-gray-100 text-gray-600',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };

  readonly statusClass: Record<string, string> = {
    todo: 'bg-gray-100 text-gray-600',
    'in-progress': 'bg-blue-100 text-blue-700',
    done: 'bg-green-100 text-green-700',
  };
}
