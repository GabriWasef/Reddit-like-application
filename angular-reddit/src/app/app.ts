import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from './article';
import { ArticleComponent } from './article/article';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ArticleComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Lista degli articoli con esempi iniziali
  articles = signal<Article[]>([
    this.createSampleArticle(
      'Angular 21: Nuove Features per Standalone Components',
      'https://angular.io/blog/announcing-angular-21'
    ),
    this.createSampleArticle(
      'TypeScript Performance Tips and Tricks',
      'https://www.typescriptlang.org/docs/handbook/performance.html'
    ),
    this.createSampleArticle(
      'Come costruire un\'applicazione scalabile con Angular',
      'https://angular.io/guide/styleguide'
    ),
    this.createSampleArticle(
      'Signals in Angular: La reattività semplificata',
      'https://angular.io/guide/signals'
    ),
    this.createSampleArticle(
      'Best Practices CSS: Grid Layout vs Flexbox',
      'https://web.dev/learn/css/'
    ),
  ]);

  /**
   * Metodo helper per creare articoli di esempio
   */
  private createSampleArticle(title: string, link: string): Article {
    const article = new Article(title, link);
    // Dai alcuni voti iniziali per rendere interessante la lista
    const randomVotes = Math.floor(Math.random() * 15) + 2;
    for (let i = 0; i < randomVotes; i++) {
      article.voteUp();
    }
    return article;
  }

  /**
   * Aggiunge un nuovo articolo alla lista
   * Implementa la logica didattica della traccia
   * @param title HTMLInputElement con il titolo
   * @param link HTMLInputElement con il link
   * @returns false per impedire il comportamento standard del form
   */
  addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean {
    // Leggo i valori dagli input
    const titleValue = title.value;
    const linkValue = link.value;

    // Stampo in console come richiesto dalla traccia
    console.log(`Adding article title: ${titleValue} and link: ${linkValue}`);

    // Creo un nuovo articolo se i campi non sono vuoti
    if (titleValue.trim() && linkValue.trim()) {
      const newArticle = new Article(titleValue, linkValue);
      
      // Aggiungo l'articolo alla lista e riordino per voti decrescenti
      const updatedList = [...this.articles(), newArticle].sort(
        (a, b) => b.votes - a.votes
      );
      this.articles.set(updatedList);

      // Pulisco gli input
      title.value = '';
      link.value = '';

      // Focus sul primo input per comodità d'uso
      title.focus();
    }

    // Ritorno false per impedire il comportamento default del form
    return false;
  }

  /**
   * Metodo per gestire l'aggiornamento del voto di un articolo
   */
  onArticleVotesChanged(): void {
    // Riordino gli articoli per voti decrescenti
    const updatedList = [...this.articles()].sort(
      (a, b) => b.votes - a.votes
    );
    this.articles.set(updatedList);
  }
}
