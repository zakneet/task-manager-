import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService } from '../../features/tasks/services/task.service';
import { Task } from '../../features/tasks/models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  tasks: Task[] = [];
  completedCount = 0;
  totalCount = 0;
  highPriorityCount = 0;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.updateStats();
    });
  }

  loadStats(): void {
    this.updateStats();
  }

  updateStats(): void {
    this.completedCount = this.taskService.getCompletedCount();
    this.totalCount = this.taskService.getTotalCount();
    this.highPriorityCount = this.taskService.getTasksByPriority('high').length;
  }

  navigateToTasks(): void {
    this.router.navigate(['/tasks']);
  }

  getRecentTasks(): Task[] {
    return this.tasks.slice(0, 5);
  }

  getProgressPercentage(): number {
    return this.totalCount === 0 ? 0 : Math.round((this.completedCount / this.totalCount) * 100);
  }

  trackByTaskId(index: number, task: Task): number {
    return task.id;
  }
}
