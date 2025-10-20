import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InicioComponent } from './view/inicio.component';
import { ListarTarefasComponent } from './view/listar-tarefas.component';

const routes: Routes = [
  { path: 'inicio', component: InicioComponent },
  { path: 'listar-tarefas', component: ListarTarefasComponent },
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
