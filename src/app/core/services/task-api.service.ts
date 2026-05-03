import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, tap, timeout } from 'rxjs/operators';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../models/task.model';

interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskApiService {
  private apiUrl = 'https://api.example.com/tasks';
  private requestTimeout = 30000; // 30 secondes

  constructor(private http: HttpClient) {}

  /**
   * Récupère toutes les tâches avec filtres optionnels
   */
  getTasks(filters?: { priority?: string; status?: string; search?: string }): Observable<Task[]> {
    let params = new HttpParams();

    if (filters) {
      if (filters.priority) params = params.set('priority', filters.priority);
      if (filters.status) params = params.set('status', filters.status);
      if (filters.search) params = params.set('search', filters.search);
    }

    return this.http.get<Task[]>(`${this.apiUrl}`, { params }).pipe(
      timeout(this.requestTimeout),
      retry(1),
      tap(tasks => console.log('Tasks fetched:', tasks)),
      catchError(this.handleError)
    );
  }

  /**
   * Récupère une tâche par ID
   */
  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`).pipe(
      timeout(this.requestTimeout),
      retry(1),
      catchError(this.handleError)
    );
  }

  /**
   * Crée une nouvelle tâche
   */
  createTask(taskData: CreateTaskDTO): Observable<Task> {
    return this.http.post<Task>(`${this.apiUrl}`, taskData).pipe(
      timeout(this.requestTimeout),
      tap(task => console.log('Task created:', task)),
      catchError(this.handleError)
    );
  }

  /**
   * Met à jour une tâche complètement
   */
  updateTask(id: number, taskData: UpdateTaskDTO): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, taskData).pipe(
      timeout(this.requestTimeout),
      tap(task => console.log('Task updated:', task)),
      catchError(this.handleError)
    );
  }

  /**
   * Met à jour partiellement une tâche (PATCH)
   */
  patchTask(id: number, changes: Partial<UpdateTaskDTO>): Observable<Task> {
    return this.http.patch<Task>(`${this.apiUrl}/${id}`, changes).pipe(
      timeout(this.requestTimeout),
      tap(task => console.log('Task patched:', task)),
      catchError(this.handleError)
    );
  }

  /**
   * Supprime une tâche
   */
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      timeout(this.requestTimeout),
      tap(() => console.log('Task deleted:', id)),
      catchError(this.handleError)
    );
  }

  /**
   * Gère les erreurs HTTP
   */
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur s\'est produite';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      switch (error.status) {
        case 0:
          errorMessage = 'Erreur de connexion. Vérifiez votre connexion internet.';
          break;
        case 400:
          errorMessage = `Requête invalide: ${error.error?.message || 'Vérifiez les données envoyées'}`;
          break;
        case 401:
          errorMessage = 'Non authentifié. Veuillez vous connecter.';
          break;
        case 403:
          errorMessage = 'Accès refusé.';
          break;
        case 404:
          errorMessage = 'Ressource non trouvée.';
          break;
        case 409:
          errorMessage = 'Conflit avec les données existantes.';
          break;
        case 500:
          errorMessage = 'Erreur serveur. Réessayez plus tard.';
          break;
        case 503:
          errorMessage = 'Service indisponible. Réessayez plus tard.';
          break;
        default:
          errorMessage = `Erreur HTTP ${error.status}: ${error.statusText}`;
      }
    }

    console.error('HTTP Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }
}
