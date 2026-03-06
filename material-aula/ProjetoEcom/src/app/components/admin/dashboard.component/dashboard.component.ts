import { Component, inject } from '@angular/core';

import { CarrinhoService } from '../../../core/services/carrinho.service';

import { RouterModule} from '@angular/router'; 

import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, RouterModule],
  
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
 
  public servicoCarrinho = inject(CarrinhoService);

  usuariosPendentes: any [] = [];

  ngOnInit() {
    const usuarios = localStorage.getItem('usuarios');

    if(usuarios){
      const lista = JSON.parse(usuarios);
      this.usuariosPendentes = lista.filter((u:any) => u.status === 'pendente');
    }
  }

  aprovarUsuario(index:number){

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    usuarios[index].status = 'aprovado';

    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    this.ngOnInit();
  }
}