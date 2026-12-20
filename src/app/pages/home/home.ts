import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Clients } from '../../components/clients/clients';

@Component({
  selector: 'app-home',
  imports: [Hero, Clients],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
