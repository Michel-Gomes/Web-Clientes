import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule   
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  apiURL = 'http://localhost:8081/api/v1/clientes';

  //variável para exibir os dados na página
  clientes = signal<any[]>([]);

  //Variável para armazenar o cliente selecionado
  cliente= signal<any>(null);

  mensagem = signal<string>('');

  pagina = 1;

  private http = inject(HttpClient);

  //criando um formulário reativo
  clienteForm = new FormGroup({
    nome: new FormControl('',[Validators.required, Validators.minLength(6)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    cpf: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{11}$/)])
  });

  ngOnInit() {

    this.http.get(this.apiURL)
    .subscribe((data) => {
     this.clientes.set(data as any[]);
    });

    }
    onCreate() {

      //setar null variável de cliente
      this.cliente.set(null);
      this.clienteForm.reset();
    }

    onEdit(cliente: any) {
      this.cliente.set(cliente);
      this.clienteForm.setValue({
        nome: cliente.nome,
        email: cliente.email,
        cpf: cliente.cpf
      });
    }

    onDelete(cliente : any) {
      if(confirm('Deseja realmente excluir o cliente: ' + cliente.nome + '?')) {
        this.http.delete(this.apiURL + '/' + cliente.id, {responseType: 'text'})
        .subscribe((data) => {
          alert(data);
          this.ngOnInit();
        });
      }
    }

  onSubmit() {

    if(this.cliente()) {

      this.http.put(this.apiURL + '/' + this.cliente().id, this.clienteForm.value, {responseType: 'text'})
      .subscribe((Data) =>{
        this.mensagem.set(Data);
        this.clienteForm.reset();
        this.ngOnInit();
      });
    } 
    else {
    this.http.post(this.apiURL, this.clienteForm.value, {responseType: 'text'})
    .subscribe((Data) =>{
      this.mensagem.set(Data);
      this.clienteForm.reset();
      this.ngOnInit();
    });
  }
  }
  onPageChange(event: any) {
    this.pagina = event;
  }
}