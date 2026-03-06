
import { Routes } from '@angular/router';

import { adminGuard } from './core/guards/admin.guard';

import { produtoResolver } from './core/resolvers/produto.resolver';

import { LoginComponent } from './components/login.component/login.component';

import {GerenciarUsuarios } from './components/admin/gerenciar-usuarios/gerenciar-usuarios'

export const routes: Routes = [
  { path: 'cadastro',
    loadComponent: () => import('./components/cadastro/cadastro.component')
    .then(m => m.CadastroComponent)
  }, 
  {
    path: 'redefinir-senha',
      loadComponent: () =>
    import('./components/redefinir-senha/redefinir-senha.component')
      .then(m => m.RedefinirSenhaComponent)
  },
  { path: 'login', component: LoginComponent },

  {
    path: 'produtos',
    children: [
      { 
        path: '', 
        /** LAZY LOADING: O componente só é baixado pelo navegador quando o usuário entra na lista.
         * Isso deixa o carregamento inicial do site muito mais rápido. */
        loadComponent: () => import('./components/catalogo/lista-produto.component/lista-produto.component').then(m => m.ProdutoListaComponent)
      },
      { 
        path: ':id', 
        // Define uma rota dinâmica que aceita um ID (ex: /produtos/1).
        loadComponent: () => import('./components/catalogo/detalhes-produto.component/detalhes-produto.component').then(m => m.DetalheComponent),
        /** RESOLVE: Antes de abrir a tela, o Angular executa o resolver para buscar o produto. */
        resolve: { produto: produtoResolver } 
      }
    ]
  },

  /** * Rota Protegida: Administração (O que o ADMIN vê)
   * canActivate: O segurança (Guard) verifica aqui se o usuário é admin antes de permitir a entrada.
   */
  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('./components/admin/dashboard.component/dashboard.component').then(m => m.DashboardComponent)
      },
      { 
        path: 'novo-produto', 
        // Carrega o formulário de cadastro, isolado na área administrativa.
        loadComponent: () => import('./components/admin/novo-produto.component/novo-produto.component').then(m => m.ProdutoFormComponent)
      }
    ]
  },

  // Rota Padrão: Se o usuário acessar a raiz (/) ou uma rota inexistente, ele é enviado para a tela.
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },

  { path: 'gerenciar-usuarios', component: GerenciarUsuarios}
];