import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  tasks$ = this.taskService.getTasks();
  tasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  trackByTaskId(index: number, task: Task): number {
    return task.id;
  }

  onToggleComplete(id: number): void {
    this.taskService.toggleComplete(id);
  }

  onDelete(id: number): void {
    this.taskService.deleteTask(id);
  }

  onEdit(id: number): void {
    this.router.navigate(['/tasks', id, 'edit']);
  }

  onView(id: number): void {
    this.router.navigate(['/tasks', id]);
  }

  onCreateTask(): void {
    this.router.navigate(['/tasks/new']);
  }
}
