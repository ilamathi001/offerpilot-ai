import { Injectable } from '@angular/core';
import { LemmaClient } from 'lemma-sdk';

@Injectable({
  providedIn: 'root'
})
export class LemmaService {

  client!: LemmaClient;

  constructor() { }

}