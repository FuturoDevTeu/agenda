import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Commitment } from 'src/type/commitments';

@Component({
  selector: 'app-list-component',
  templateUrl: './list-component.component.html',
  styleUrls: ['./list-component.component.css']
})
export class ListComponentComponent implements OnInit {

  commitment: Commitment | null = null;

  constructor(private route: Router) { }

  ngOnInit(): void {
  }

  back(){
    this.route.navigate([""]);
  }

}
