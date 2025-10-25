import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Commitment } from 'src/type/commitments';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {
  showRegister = true;
  showList = false;

  commitments: Commitment[] = [
    {title:"teste", description: "teste", id: "1"},
    {title:"teste3", description: "teste", id: "2"},
    {title:"teste4", description: "teste", id: "3"},
    {title:"teste5", description: "teste", id: "4"},
    {title:"teste6", description: "teste", id: "5"},
    {title:"teste7", description: "teste", id: "6"},
    {title:"Sair para o shopping Segunda feiras", description: "teste", id: "9"},
    {title: "teste27", description: "Teste2", id: "7"}
  ];
  
    constructor(private route: Router) { }

  ngOnInit(): void {
  }

  showListTab(){
    this.showRegister = false;
    this.showList = true;
  }
  showRegisterTab(){
    this.showRegister = true;
    this.showList = false;
  }
  goPageCommitment(id: string){
    this.route.navigate([`/compromisso/${id}`])
  }

}
