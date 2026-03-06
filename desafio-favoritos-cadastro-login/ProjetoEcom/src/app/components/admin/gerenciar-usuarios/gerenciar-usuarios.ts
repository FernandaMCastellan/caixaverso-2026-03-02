import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gerenciar-usuarios',
  imports: [CommonModule],
  templateUrl: './gerenciar-usuarios.html',
  styleUrl: './gerenciar-usuarios.css',
})
export class GerenciarUsuarios {

  usuarios: any[] = [];

  ngOnInit(){
    const usuariosSalvos = localStorage.getItem('usiarios');

    if(usuariosSalvos){
      this.usuarios = JSON.parse(usuariosSalvos);
    }
  }

  aprovarUsuario(index:number) {
    this.usuarios[index].status = 'aprovado';
    localStorage.setItem('usuarios', JSON.stringify(this.usuarios))
  }



}
