import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GerenciamentoService } from '../service/gerenciamento.service';
import { Gerenciamento } from '../model/gerenciamento';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-listar-tarefas',
  templateUrl: './listar-tarefas.component.html',
  styleUrls: ['./listar-tarefas.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ListarTarefasComponent implements OnInit {
  mensagem: string = '';
  tipoMensagem: 'sucesso' | 'erro' = 'sucesso';

  mostrarFormulario: boolean = false;
  tarefaSelecionada: Gerenciamento = {
    titulo: '',
    descricao: '',
    dataLimite: '',
    prioridade: 1,
    concluida: false,
  } as Gerenciamento;

  tarefas: Gerenciamento[] = [];
  carregando: boolean = false;

  constructor(private gerenciamentoService: GerenciamentoService) {}

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas(): void {
    this.carregando = true;
    this.gerenciamentoService.listarTarefas().subscribe({
      next: (data) => {
        this.tarefas = data;
        this.carregando = false;
      },
      error: (err) => {
        this.exibirMensagem(
          'Erro ao carregar tarefas. Verifique se o backend está rodando.',
          'erro'
        );
        this.carregando = false;
        console.error('Erro ao carregar tarefas:', err);
      },
    });
  }

  abrirFormulario(tarefa?: Gerenciamento): void {
    this.tarefaSelecionada = tarefa
      ? { ...tarefa }
      : ({
          titulo: '',
          descricao: '',
          dataLimite: '',
          prioridade: 1,
          concluida: false,
        } as Gerenciamento);
    this.mostrarFormulario = true;
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
    this.tarefaSelecionada = {} as Gerenciamento;
  }

  salvarTarefa(tarefa: Gerenciamento): void {
    if (tarefa.codigo) {
      this.gerenciamentoService.atualizarTarefa(tarefa.codigo, tarefa).subscribe({
        next: () => {
          this.exibirMensagem('Tarefa atualizada com sucesso!', 'sucesso');
          this.fecharFormulario();
          this.carregarTarefas();
        },
        error: (err) => {
          this.exibirMensagem('Erro ao atualizar tarefa.', 'erro');
          console.error('Erro ao atualizar tarefa:', err);
        },
      });
    } else {
      const tarefaParaCriar = { ...tarefa };
      delete tarefaParaCriar.codigo;

      this.gerenciamentoService.criarTarefa(tarefaParaCriar).subscribe({
        next: () => {
          this.exibirMensagem('Tarefa criada com sucesso!', 'sucesso');
          this.fecharFormulario();
          this.carregarTarefas();
        },
        error: (err) => {
          this.exibirMensagem('Erro ao criar tarefa.', 'erro');
          console.error('Erro ao criar tarefa:', err);
        },
      });
    }
  }

  marcarConcluida(tarefa: Gerenciamento): void {
    if (tarefa.codigo) {
      tarefa.concluida = !tarefa.concluida;
      this.gerenciamentoService.atualizarTarefa(tarefa.codigo, tarefa).subscribe({
        next: () => {
          this.exibirMensagem(`Tarefa ${tarefa.concluida ? 'concluída' : 'reaberta'}!`, 'sucesso');
          this.carregarTarefas();
        },
        error: (err) => {
          this.exibirMensagem('Erro ao marcar tarefa.', 'erro');
          console.error('Erro ao marcar tarefa:', err);
        },
      });
    }
  }

  deletarTarefa(codigo: number | undefined): void {
    if (codigo) {
      this.gerenciamentoService.deletarTarefa(codigo).subscribe({
        next: () => {
          this.exibirMensagem('Tarefa excluída com sucesso!', 'sucesso');
          this.carregarTarefas();
        },
        error: (err) => {
          this.exibirMensagem('Erro ao excluir tarefa.', 'erro');
          console.error('Erro ao excluir tarefa:', err);
        },
      });
    }
  }

  getPrioridadeCor(prioridade: string | number): string {
    const p = String(prioridade);
    switch (p) {
      case 'Alta':
        return 'danger';
      case 'Média':
        return 'warning';
      case 'Baixa':
        return 'success';
      default:
        return 'secondary';
    }
  }

  getPrioridadeTexto(prioridade: string | number): string {
    return String(prioridade);
  }

  exibirMensagem(msg: string, tipo: 'sucesso' | 'erro'): void {
    this.mensagem = msg;
    this.tipoMensagem = tipo;
    setTimeout(() => {
      this.mensagem = '';
    }, 3000);
  }
}
