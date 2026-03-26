import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, map } from 'rxjs';
import { Project } from '../models/project.models';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  // Az Angular buildeléskor automatikusan eldönti, melyik fájlból vegye az értéket
  private apiUrl = `${environment.apiUrl}/get_projects.php`;
  private uploadsBase = environment.uploadsUrl;

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl).pipe(
      map(projects => projects.map(p => ({
        ...p,
        // A PHP-ból jövő 'thumbnail' (pl. page_projects/kep.jpg) elé fűzzük az alap URL-t
        thumbnail: this.uploadsBase + p.thumbnail
      })))
    );
  }

  //Szűrés típus alapján
  getProjectsByType(type: 'web' | 'design'): Observable<Project[]> {
    return this.getProjects().pipe(
      map(projects => projects.filter(p => p.type === type))
    );
  }
}