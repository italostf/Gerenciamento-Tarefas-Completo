import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Gerenciamento } from '../model/gerenciamento';

@Injectable({
  providedIn: 'root',
})
export class GerenciamentoService {
  private apiUrl = 'http://localhost:8080/api/gerenciamento';

  constructor(private http: HttpClient) {}

  listarTarefas(): Observable<Gerenciamento[]> {
    return this.http.get<Gerenciamento[]>(this.apiUrl);
  }

  obterTarefa(id: number): Observable<Gerenciamento> {
    return this.http.get<Gerenciamento>(`${this.apiUrl}/${id}`);
  }

  criarTarefa(tarefa: Gerenciamento): Observable<Gerenciamento> {
    return this.http.post<Gerenciamento>(this.apiUrl, tarefa);
  }

  atualizarTarefa(id: number, tarefa: Gerenciamento): Observable<Gerenciamento> {
    return this.http.put<Gerenciamento>(`${this.apiUrl}/${id}`, tarefa);
  }

  deletarTarefa(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
