import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Article } from '../article';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-article',
  imports: [CommonModule],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class ArticleComponent {
  // Input: riceve un oggetto Article dal componente padre
  @Input() article!: Article;

  // Output: emette un evento quando il numero di voti cambia
  @Output() votesChanged = new EventEmitter<void>();

  /**
   * Incrementa i voti dell'articolo
   */
  voteUp(): void {
    this.article.voteUp();
    this.votesChanged.emit();
  }

  /**
   * Decrementa i voti dell'articolo
   */
  voteDown(): void {
    this.article.voteDown();
    this.votesChanged.emit();
  }

  /**
   * Apre il link dell'articolo in una nuova finestra
   */
  openLink(): void {
    window.open(this.article.link, '_blank');
  }
}
