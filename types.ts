export interface DocumentContent {
  id: string;
  title: string;
  category: 'Physics' | 'Chemistry' | 'Exam' | 'General';
  level: string;
  description: string;
  content: string;
  tags: string[];

  pdfFile?: string;       // Chemin vers le PDF original (optionnel)
  summaryFile?: string;   // Chemin vers le fichier texte de résumé (optionnel)
}