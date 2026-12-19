# Inventaire des images bikeverbier.ch

Toutes les images sont servies depuis le CDN Framer (`framerusercontent.com/images/<id>`).
**Reco** : récupérer les **originaux HD** dans tes archives design (sources Tiffany Troillet / tes exports) plutôt que la version compressée Framer. L'URL Framer sans paramètres `?width&height` donne l'original, mais c'est souvent déjà ré-encodé.

Format à produire pour le web : WebP + fallback JPG, plusieurs tailles (`srcset`), lazy-loading sauf le hero.

## Accueil
| ID Framer | Usage |
|---|---|
| `dipvhd0ZpczIH5QEyvHDxI1lDME.jpg` | Hero (cycliste en descente) — 1920×1280 |
| `J7Fl56Pxct9tqMf8pwTfObveTgA.jpg` | Carte « Sortie d'entreprise » |
| `SO9L2g9tvMFHPGzlNWsVmn7Tc.jpg` | Carte « Guide privé / Rando gourmande » |
| `ioR8bKK7RSfZqjiz3m9vRTX4vzs.jpg` | Carte « Semaine guidée + chalet » |
| `kLLIJAJ96l3guqejmgNYPBwBMM.jpg` | Carte « Nepal » — 4032×2268 |
| `uvhPTgASQYRvaT3DS75MvL0ow.jpg` | Bloc « Bienvenue » (coach) — aussi photo Guillermo |
| `VmZCJkcZrWU6fjIk0c7TPmNeEiM.jpg` | Image OG/partage de la home |

## Guide privé
| ID Framer | Usage |
|---|---|
| `6k7ZMm0IGdqLiAkfQbKrOkOYSM.jpg` | Hero guide — 1920×1280 |
| `eNIDRVnLPdjGZ3D0KgjZ45kr4ZU.jpg` | Section vidéos techniques — 1900×1267 |

## Sortie d'entreprise
| ID Framer | Usage |
|---|---|
| `b3eYJxnSISxgNNWI07NsrJ3KI4.jpg` | Hero entreprise — 1920×1280 |
| `QOUPDJeY3cE3wMkmlY64CoHIBxY.png` | Visuel bloc contact (récurrent sur plusieurs pages) |

## Semaine guidée + chalet
| ID Framer | Usage |
|---|---|
| `F3AjQSAmzLZ6tHtoWjWCYWp5aw.jpg` | Hero — 1440×979 |
| `qzi9VJDDC9udO3UkHE3Xj4KZ61E.jpg` | Chalet — 1440×965 |
| `q0qjI1IWFj6xqUz7Hr294Yxtzg.jpg` | Lift pass — 1500×1000 |
| `RKSP8ywd9BXFaOnzOGQ5rGkaxA.jpg` | Galerie — 1900×1267 |
| `BMHRQg4HlXkMn5f6mTAWkwRD1sU.jpg` | Galerie — 1500×1000 |
| `b7njBvbyqEZraqbSWOyIpaIO4.jpg` | Galerie — 1500×1000 |

## Paysages du Haut-Mustang, décembre 2026

Page Népal en trois langues. Crédits, licences et liens d’origine dans `src/data/credits.ts` et sur `/credits/`. Les variantes WebP pour téléphone portent le suffixe `-sm`. Les copies JPEG de 2 000 px sont conservées dans `src/assets/photos-libres/`.

| Image | Crédit | Licence |
| --- | --- | --- |
| `mustang-dhakmar.webp` | Dhakmar cliffs, Jean-Marie Hullot (Jmhullot), Wikimedia Commons. Recadrage à l’affichage et compression web. | CC BY 3.0 |
| `mustang-monastere.webp` | ashok acharya, Unsplash | Unsplash License |

## Nepal (crédits photos : Soren Rickards)
| ID Framer | Usage |
|---|---|
| `kLLIJAJ96l3guqejmgNYPBwBMM.jpg` | Hero — 4032×2268 |
| `3ApUpsB0s2YVqS78oFApDG3qIU.jpg` | Vallée du Mustang — 6048×8064 (portrait) |
| `8RqlWuqNKHjHsyKd1q60CFQwVk.png` | 10 guided days — 3850×2887 |
| `OgvadCrXRjMjl1CO3iA8KhPo2w.png` | Private shuttle — 4033×3025 |
| `zJYTYnyjmS3VxCnu3Pe998lHLw.jpg` | Galerie — 4160×2775 |
| `onxn6J8ZpmaVRbtuqQp9Le8HYUM.jpg` | Galerie — 4160×2775 |
| `p6CtQFZmQ56R4OA2GLVc2tlcx6k.jpg` | Galerie + OG Nepal — 4160×2775 |

## Contact (guides)
| ID Framer | Usage |
|---|---|
| `uvhPTgASQYRvaT3DS75MvL0ow.jpg` | Guillermo Ruoss |
| `PynoT1fkgruv9NzKmhlwoc8OMY.jpeg` | Joshua Ruoss — 4032×3024 |
| `K3FNFkwvWASIzyxLq9yRExPMM.jpeg` | Gilles Ammann — 1126×1500 |

## Divers
- `l0eD4PCp2VAmzmeruvXBOB7Ukb0.png` — image OG par défaut (la plupart des pages).
- Logos partenaires : à récupérer (section « Nos partenaires », non identifiables dans le HTML).
- Icône WhatsApp : remplacer par un SVG inline propre (règle atelier : pas d'icônes externes).

## Photos libres de droits ajoutées le 22.09.2026 (Wikimedia Commons)

Servies depuis `public/img/libre/` (WebP 1600 px, bandeau 1920 px), copies 2000 px dans `src/assets/photos-libres/` (hors build), registre dans `src/data/credits.ts`, crédits publics sur `/credits/` (lien dans le pied de page). Licences CC BY-SA : attribution + même licence pour l'image, rien d'autre. Ne pas réutiliser ces photos sur un autre site sans reprendre les crédits.

| Fichier | Usage | Licence |
|---|---|---|
| `verbier-ruinettes-sentiers.webp` | Section bike park (page VTT à Verbier, 3 langues) | CC BY-SA 4.0, Sylvie Nicollerat |
| `verbier-village-ete.webp` | Page entreprise, bloc « Pourquoi Verbier » | CC BY-SA 4.0, Jérémy Toma |
| `melezes-automne-valais.webp` | Bandeau « De mai à octobre » (page entreprise) | CC BY-SA 4.0, Giles Laurent (forêt d'Aletsch) |
| `vtt-verbier-singletrack.webp` | Carte « Les sentiers au-dessus de la station » | CC BY-SA 2.0, /kallu |
| `ebike-tout-suspendu.webp` | Plus utilisée dans les pages depuis le 23.09 (remplacée par des photos de Verbier), gardée pour les crédits | CC0, N1k0mmons (Les Saisies) |
| `lourtier-val-de-bagnes.webp` | Page location, bloc « Où rouler » | CC0, Plutowiki |
| `grand-combin-la-chaux.webp` | Page guide | CC BY-SA 4.0, Zacharie Grossen |
| `vtt-sentier-alpin.webp` | Page cours | CC BY 2.0, TRAILSOURCE.COM (Lenzerheide) |

Non trouvé en libre de droits : bike park de Verbier (Tire's Fire), télécabine avec vélos, groupe en e-bike, terrasse d'alpage valaisanne. À photographier maison.
