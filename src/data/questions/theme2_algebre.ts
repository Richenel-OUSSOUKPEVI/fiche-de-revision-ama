import type { ThemeName } from '../../types/exam';
import type { RawQuestion } from './theme1_maths';

const T: ThemeName = 'Algèbre linéaire & géométrie';

export const THEME2_QUESTIONS: RawQuestion[] = [
  // Page 5
  { originalNumber: 121, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(0\\,;\\,1)$ et $(-5\\,;\\,2)$ vaut :', options: { A: '$-2$', B: '$2$', C: '$3$', D: '$-5$' } },
  { originalNumber: 122, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(-2\\,;\\,4)$ et $(-3\\,;\\,2)$ vaut :', options: { A: '$-16$', B: '$1$', C: '$14$', D: '$-2$' } },
  { originalNumber: 123, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(-2\\,;\\,-4)$ et $(4\\,;\\,2)$ vaut :', options: { A: '$-15$', B: '$-20$', C: '$0$', D: '$-16$' } },
  { originalNumber: 124, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(4\\,;\\,1)$ et $(2\\,;\\,3)$ vaut :', options: { A: '$10$', B: '$14$', C: '$5$', D: '$11$' } },
  { originalNumber: 125, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(-5\\,;\\,2)$ et $(-2\\,;\\,1)$ vaut :', options: { A: '$8$', B: '$12$', C: '$-4$', D: '$-9$' } },
  { originalNumber: 126, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(6\\,;\\,-5)$ et $(3\\,;\\,2)$ vaut :', options: { A: '$28$', B: '$8$', C: '$6$', D: '$-3$' } },
  { originalNumber: 127, theme: T, difficulty: 'intermediaire', statement: 'Le produit scalaire de $(-3\\,;\\,2\\,;\\,-1)$ et $(-2\\,;\\,2\\,;\\,0)$ vaut :', options: { A: '$10$', B: '$-2$', C: '$7$', D: '$13$' } },
  { originalNumber: 128, theme: T, difficulty: 'intermediaire', statement: 'Le produit scalaire de $(-2\\,;\\,-1\\,;\\,4)$ et $(3\\,;\\,-2\\,;\\,-2)$ vaut :', options: { A: '$4$', B: '$-12$', C: '$-14$', D: '$0$' } },
  { originalNumber: 129, theme: T, difficulty: 'intermediaire', statement: 'La norme du vecteur $(5\\,;\\,12)$ vaut :', options: { A: '$14$', B: '$169$', C: '$17$', D: '$13$' } },

  // Page 6
  { originalNumber: 130, theme: T, difficulty: 'intermediaire', statement: 'La norme du vecteur $(-9\\,;\\,12)$ vaut :', options: { A: '$21$', B: '$225$', C: '$15$', D: '$3$' } },
  { originalNumber: 131, theme: T, difficulty: 'facile', statement: 'La norme du vecteur $(3\\,;\\,4)$ vaut :', options: { A: '$5$', B: '$6$', C: '$25$', D: '$7$' } },
  { originalNumber: 132, theme: T, difficulty: 'facile', statement: 'La norme du vecteur $(8\\,;\\,6)$ vaut :', options: { A: '$100$', B: '$10$', C: '$11$', D: '$14$' } },
  { originalNumber: 133, theme: T, difficulty: 'intermediaire', statement: 'La norme du vecteur $(-5\\,;\\,12)$ vaut :', options: { A: '$7$', B: '$17$', C: '$169$', D: '$13$' } },
  { originalNumber: 134, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} 4 & 6 \\\\ -4 & -1 \\end{pmatrix}$ vaut :', options: { A: '$-20$', B: '$-28$', C: '$20$', D: '$-10$' } },
  { originalNumber: 135, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} 6 & 6 \\\\ 3 & -4 \\end{pmatrix}$ vaut :', options: { A: '$42$', B: '$-41$', C: '$-6$', D: '$-42$' } },
  { originalNumber: 136, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} -3 & 0 \\\\ -1 & -4 \\end{pmatrix}$ vaut :', options: { A: '$12$', B: '$13$', C: '$3$', D: '$-12$' } },
  { originalNumber: 137, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} 0 & 5 \\\\ 6 & -4 \\end{pmatrix}$ vaut :', options: { A: '$-30$', B: '$20$', C: '$30$', D: '$-29$' } },
  { originalNumber: 138, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} 3 & 0 \\\\ -3 & 4 \\end{pmatrix}$ vaut :', options: { A: '$13$', B: '$-9$', C: '$-12$', D: '$12$' } },
  { originalNumber: 139, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} -2 & 4 \\\\ 6 & 4 \\end{pmatrix}$ vaut :', options: { A: '$16$', B: '$-32$', C: '$32$', D: '$-28$' } },
  { originalNumber: 140, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} 5 & 4 \\\\ -1 & 3 \\end{pmatrix}$ vaut :', options: { A: '$11$', B: '$19$', C: '$-19$', D: '$-17$' } },
  { originalNumber: 141, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} -4 & 4 \\\\ 1 & -1 \\end{pmatrix}$ vaut :', options: { A: '$0$', B: '$-1$', C: '$1$', D: '$8$' } },
  { originalNumber: 142, theme: T, difficulty: 'intermediaire', statement: 'Le déterminant de $\\begin{pmatrix} 4 & 2 \\\\ 3 & -3 \\end{pmatrix}$ vaut :', options: { A: '$-18$', B: '$-17$', C: '$18$', D: '$-6$' } },
  { originalNumber: 143, theme: T, difficulty: 'difficile', statement: '$\\begin{pmatrix} 0 & -3 \\\\ -3 & 3 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$ vaut :', options: { A: '$\\begin{pmatrix} -9 \\\\ 0 \\end{pmatrix}$', B: '$\\begin{pmatrix} 6 \\\\ -15 \\end{pmatrix}$', C: '$\\begin{pmatrix} 0 \\\\ -6 \\end{pmatrix}$', D: '$\\begin{pmatrix} 0 \\\\ -2 \\end{pmatrix}$' } },
  { originalNumber: 144, theme: T, difficulty: 'difficile', statement: '$\\begin{pmatrix} 4 & -1 \\\\ -1 & 0 \\end{pmatrix} \\begin{pmatrix} -1 \\\\ 0 \\end{pmatrix}$ vaut :', options: { A: '$\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$', B: '$\\begin{pmatrix} -4 \\\\ 0 \\end{pmatrix}$', C: '$\\begin{pmatrix} -4 \\\\ 1 \\end{pmatrix}$', D: '$\\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}$' } },
  { originalNumber: 145, theme: T, difficulty: 'difficile', statement: '$\\begin{pmatrix} -1 & 2 \\\\ -1 & 4 \\end{pmatrix} \\begin{pmatrix} -2 \\\\ -1 \\end{pmatrix}$ vaut :', options: { A: '$\\begin{pmatrix} -2 \\\\ -3 \\end{pmatrix}$', B: '$\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$', C: '$\\begin{pmatrix} 0 \\\\ -2 \\end{pmatrix}$', D: '$\\begin{pmatrix} 3 \\\\ -8 \\end{pmatrix}$' } },
  { originalNumber: 146, theme: T, difficulty: 'difficile', statement: '$\\begin{pmatrix} -3 & 3 \\\\ -2 & 4 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$ vaut :', options: { A: '$\\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}$', B: '$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$', C: '$\\begin{pmatrix} -13 \\\\ 17 \\end{pmatrix}$', D: '$\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$' } },
  { originalNumber: 147, theme: T, difficulty: 'difficile', statement: '$\\begin{pmatrix} 2 & -2 \\\\ -3 & 1 \\end{pmatrix} \\begin{pmatrix} 0 \\\\ -2 \\end{pmatrix}$ vaut :', options: { A: '$\\begin{pmatrix} 0 \\\\ -4 \\end{pmatrix}$', B: '$\\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$', C: '$\\begin{pmatrix} 6 \\\\ -2 \\end{pmatrix}$', D: '$\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$' } },
  { originalNumber: 148, theme: T, difficulty: 'difficile', statement: '$\\begin{pmatrix} 3 & 0 \\\\ 1 & -1 \\end{pmatrix} \\begin{pmatrix} 1 \\\\ -3 \\end{pmatrix}$ vaut :', options: { A: '$\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$', B: '$\\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$', C: '$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$', D: '$\\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$' } },
  { originalNumber: 149, theme: T, difficulty: 'intermediaire', statement: 'La distance entre les points $(2\\,;\\,0)$ et $(8\\,;\\,8)$ vaut :', options: { A: '$10$', B: '$100$', C: '$14$', D: '$2$' } },
  { originalNumber: 150, theme: T, difficulty: 'intermediaire', statement: 'La distance entre les points $(-3\\,;\\,-2)$ et $(6\\,;\\,10)$ vaut :', options: { A: '$3$', B: '$225$', C: '$21$', D: '$15$' } },
  { originalNumber: 151, theme: T, difficulty: 'intermediaire', statement: 'La distance entre les points $(0\\,;\\,3)$ et $(12\\,;\\,8)$ vaut :', options: { A: '$17$', B: '$169$', C: '$7$', D: '$13$' } },
  { originalNumber: 152, theme: T, difficulty: 'intermediaire', statement: 'La distance entre les points $(1\\,;\\,1)$ et $(7\\,;\\,9)$ vaut :', options: { A: '$2$', B: '$100$', C: '$14$', D: '$10$' } },

  // Page 7
  { originalNumber: 153, theme: T, difficulty: 'difficile', statement: "La rotation de centre $O$ et d'angle $90^\\circ$ (sens inverse des aiguilles d'une montre) envoie $(-4\\,;\\,-3)$ sur :", options: { A: '$(4\\,;\\,-3)$', B: '$(3\\,;\\,-4)$', C: '$(-3\\,;\\,-4)$', D: '$(-3\\,;\\,4)$' } },
  { originalNumber: 154, theme: T, difficulty: 'difficile', statement: "La rotation de centre $O$ et d'angle $90^\\circ$ (sens inverse des aiguilles d'une montre) envoie $(-5\\,;\\,4)$ sur :", options: { A: '$(5\\,;\\,4)$', B: '$(4\\,;\\,-5)$', C: '$(-4\\,;\\,-5)$', D: '$(4\\,;\\,5)$' } },
  { originalNumber: 155, theme: T, difficulty: 'difficile', statement: "La rotation de centre $O$ et d'angle $90^\\circ$ (sens inverse des aiguilles d'une montre) envoie $(3\\,;\\,-1)$ sur :", options: { A: '$(-1\\,;\\,-3)$', B: '$(-3\\,;\\,-1)$', C: '$(1\\,;\\,3)$', D: '$(-1\\,;\\,3)$' } },
  { originalNumber: 156, theme: T, difficulty: 'difficile', statement: "La rotation de centre $O$ et d'angle $90^\\circ$ (sens inverse des aiguilles d'une montre) envoie $(-3\\,;\\,1)$ sur :", options: { A: '$(1\\,;\\,3)$', B: '$(3\\,;\\,1)$', C: '$(1\\,;\\,-3)$', D: '$(-1\\,;\\,-3)$' } },
  { originalNumber: 157, theme: T, difficulty: 'difficile', statement: "La rotation de centre $O$ et d'angle $90^\\circ$ (sens inverse des aiguilles d'une montre) envoie $(-1\\,;\\,-5)$ sur :", options: { A: '$(-5\\,;\\,1)$', B: '$(1\\,;\\,-5)$', C: '$(5\\,;\\,-1)$', D: '$(-5\\,;\\,-1)$' } },
  { originalNumber: 158, theme: T, difficulty: 'difficile', statement: "La rotation de centre $O$ et d'angle $90^\\circ$ (sens inverse des aiguilles d'une montre) envoie $(2\\,;\\,4)$ sur :", options: { A: '$(-2\\,;\\,4)$', B: '$(4\\,;\\,-2)$', C: '$(-4\\,;\\,2)$', D: '$(4\\,;\\,2)$' } },
  { originalNumber: 159, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(3\\,;\\,k)$ et $(6\\,;\\,4)$ sont-ils colinéaires ?', options: { A: '$k = 2$', B: '$k = -2$', C: '$k = 6$', D: '$k = 4$' } },
  { originalNumber: 160, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(1\\,;\\,k)$ et $(2\\,;\\,-2)$ sont-ils colinéaires ?', options: { A: '$k = -2$', B: '$k = 2$', C: '$k = -1$', D: '$k = 1$' } },
  { originalNumber: 161, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(3\\,;\\,k)$ et $(9\\,;\\,-9)$ sont-ils colinéaires ?', options: { A: '$k = 3$', B: '$k = -3$', C: '$k = 0$', D: '$k = -9$' } },
  { originalNumber: 162, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(4\\,;\\,k)$ et $(12\\,;\\,9)$ sont-ils colinéaires ?', options: { A: '$k = 6$', B: '$k = 3$', C: '$k = -3$', D: '$k = 9$' } },
  { originalNumber: 163, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(4\\,;\\,k)$ et $(12\\,;\\,6)$ sont-ils colinéaires ?', options: { A: '$k = 5$', B: '$k = -2$', C: '$k = 6$', D: '$k = 2$' } },
  { originalNumber: 164, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(k\\,;\\,3)$ et $(2\\,;\\,-4)$ sont-ils orthogonaux ?', options: { A: '$k = 6$', B: '$k = -6$', C: '$k = -4$', D: '$k = 7$' } },
  { originalNumber: 165, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(k\\,;\\,2)$ et $(2\\,;\\,-1)$ sont-ils orthogonaux ?', options: { A: '$k = -1$', B: '$k = 2$', C: '$k = 1$', D: '$k = 0$' } },
  { originalNumber: 166, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(k\\,;\\,1)$ et $(2\\,;\\,8)$ sont-ils orthogonaux ?', options: { A: '$k = -4$', B: '$k = -3$', C: '$k = 8$', D: '$k = 4$' } },
  { originalNumber: 167, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(k\\,;\\,3)$ et $(1\\,;\\,1)$ sont-ils orthogonaux ?', options: { A: '$k = -3$', B: '$k = 3$', C: '$k = 1$', D: '$k = -2$' } },
  { originalNumber: 168, theme: T, difficulty: 'intermediaire', statement: 'Pour quelle valeur de $k$ les vecteurs $(k\\,;\\,2)$ et $(2\\,;\\,-5)$ sont-ils orthogonaux ?', options: { A: '$k = -5$', B: '$k = 0$', C: '$k = 6$', D: '$k = 5$' } },
  { originalNumber: 169, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(-2\\,;\\,6)$ et $(5\\,;\\,0)$ vaut :', options: { A: '$-10$', B: '$-9$', C: '$9$', D: '$30$' } },
  { originalNumber: 170, theme: T, difficulty: 'facile', statement: 'Le produit scalaire de $(-3\\,;\\,-4)$ et $(-2\\,;\\,1)$ vaut :', options: { A: '$5$', B: '$2$', C: '$10$', D: '$-8$' } },
];
