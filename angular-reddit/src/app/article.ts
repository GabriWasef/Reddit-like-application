/**
 * Modello per rappresentare un articolo Reddit-like
 */
export class Article {
  title: string;
  link: string;
  votes: number = 0;

  constructor(title: string, link: string) {
    this.title = title;
    this.link = link;
    this.votes = 0;
  }

  /**
   * Incrementa il numero di voti
   */
  voteUp(): void {
    this.votes++;
  }

  /**
   * Decrementa il numero di voti
   */
  voteDown(): void {
    this.votes--;
  }
}
