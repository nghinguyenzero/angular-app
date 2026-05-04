import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Task, TaskStatus } from '../../shared/models/task.model';
import { TaskListComponent } from './components/task-list/task-list';

type FilterTab = 'all' | TaskStatus;

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [FormsModule, NgClass, TaskListComponent],
  templateUrl: './tasks.html',
})
export class TasksComponent {
  private tasks = signal<Task[]>([
    { id: '1', title: 'Design new landing page', description: 'Create mockups in Figma', status: 'in-progress', priority: 'high', dueDate: new Date('2026-05-10'), createdAt: new Date() },
    { id: '2', title: 'Fix login bug', description: 'Session not persisting on mobile', status: 'todo', priority: 'high', dueDate: new Date('2026-05-07'), createdAt: new Date() },
    { id: '3', title: 'Write unit tests for auth service', description: '', status: 'todo', priority: 'medium', dueDate: null, createdAt: new Date() },
    { id: '4', title: 'Update dependencies', description: 'Angular 21 upgrade', status: 'done', priority: 'low', dueDate: null, createdAt: new Date() },
    { id: '5', title: 'Deploy to staging', description: 'Run CI/CD pipeline', status: 'done', priority: 'medium', dueDate: null, createdAt: new Date() },
  ]);

  protected activeTab = signal<FilterTab>('all');
  protected newTaskTitle = signal('');

  readonly tabs: { value: FilterTab; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ];

  protected filteredTasks = computed(() => {
    const tab = this.activeTab();
    return tab === 'all' ? this.tasks() : this.tasks().filter(t => t.status === tab);
  });

  protected taskCount = computed(() => ({
    all: this.tasks().length,
    todo: this.tasks().filter(t => t.status === 'todo').length,
    'in-progress': this.tasks().filter(t => t.status === 'in-progress').length,
    done: this.tasks().filter(t => t.status === 'done').length,
  }));

  addTask() {
    const title = this.newTaskTitle().trim();
    if (!title) return;
    this.tasks.update(tasks => [...tasks, {
      id: crypto.randomUUID(),
      title,
      description: '',
      status: 'todo',
      priority: 'medium',
      dueDate: null,
      createdAt: new Date(),
    }]);
    this.newTaskTitle.set('');
  }

  toggleTask(id: string) {
    this.tasks.update(tasks => tasks.map(t =>
      t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t
    ));
  }

  deleteTask(id: string) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}
