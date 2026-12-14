export interface Post {
  id: number;
  title: string;
  body: string;
  date: string;
}


  // TRUNCATE WORDS
  export function truncateToWords(text = '', limit = 40)  {
    const words = text.trim().split(/\s+/);

    if(words.length <= limit) {
      return text;
    }

    return words.slice(0, limit).join(' ') + '...';
  };
