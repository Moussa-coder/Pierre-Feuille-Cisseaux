        document.addEventListener('DOMContentLoaded', function() {
            // Variables pour le score
            let scoreJoueur = 0;
            let scoreOrdinateur = 0;
            let choixJoueur = null;
            let choixOrdinateur = null;
            let mancheTerminee = false;
            let historique = [];
            
            // Éléments du DOM
            const scoreJoueurElement = document.getElementById('score-joueur');
            const scoreOrdinateurElement = document.getElementById('score-ordinateur');
            const scoreTotalElement = document.getElementById('score-total');
            const messageElement = document.getElementById('message');
            const resetButton = document.getElementById('reset');
            const nextButton = document.getElementById('next');
            const choixJoueurButtons = document.querySelectorAll('.player-choice');
            const choixOrdinateurElements = document.querySelectorAll('.computer-choice');
            const historyElement = document.getElementById('history');
            
            // Fonction pour mettre à jour l'affichage du score
            function mettreAJourScore() {
                scoreJoueurElement.textContent = scoreJoueur;
                scoreOrdinateurElement.textContent = scoreOrdinateur;
                scoreTotalElement.textContent = `${scoreJoueur} - ${scoreOrdinateur}`;
            }
            
            // Fonction pour le choix de l'ordinateur
            function choixAleatoire() {
                const choix = ['pierre', 'feuille', 'ciseaux'];
                return choix[Math.floor(Math.random() * 3)];
            }
            
            // Fonction pour déterminer le gagnant
            function determinerGagnant(joueur, ordinateur) {
                if (joueur === ordinateur) {
                    return 'égalité';
                }
                
                if (
                    (joueur === 'pierre' && ordinateur === 'ciseaux') ||
                    (joueur === 'feuille' && ordinateur === 'pierre') ||
                    (joueur === 'ciseaux' && ordinateur === 'feuille')
                ) {
                    return 'joueur';
                }
                
                return 'ordinateur';
            }
            
            // Fonction pour ajouter une entrée à l'historique
            function ajouterHistorique(joueur, ordinateur, resultat) {
                const parties = {
                    pierre: 'Pierre',
                    feuille: 'Feuille',
                    ciseaux: 'Ciseaux'
                };
                
                const icones = {
                    pierre: 'fa-hand-rock',
                    feuille: 'fa-hand-paper',
                    ciseaux: 'fa-hand-scissors'
                };
                
                const resultats = {
                    joueur: 'Victoire',
                    ordinateur: 'Défaite',
                    égalité: 'Égalité'
                };
                
                const couleurs = {
                    joueur: 'text-green-400',
                    ordinateur: 'text-red-400',
                    égalité: 'text-yellow-400'
                };
                
                historique.unshift({
                    joueur,
                    ordinateur,
                    resultat
                });
                
                // Limiter l'historique aux 5 dernières parties
                if (historique.length > 5) {
                    historique.pop();
                }
                
                // Mettre à jour l'affichage de l'historique
                historyElement.innerHTML = historique.map(partie => `
                    <div class="flex items-center justify-between py-2 border-b border-white/10">
                        <div class="flex items-center">
                            <i class="${icones[partie.joueur]} text-blue-300 mr-2"></i>
                            <span>${parties[partie.joueur]}</span>
                        </div>
                        <div class="mx-4">vs</div>
                        <div class="flex items-center">
                            <i class="${icones[partie.ordinateur]} text-red-300 mr-2"></i>
                            <span>${parties[partie.ordinateur]}</span>
                        </div>
                        <div class="${couleurs[partie.resultat]} ml-4 font-semibold">${resultats[partie.resultat]}</div>
                    </div>
                `).join('');
                
                if (historique.length === 0) {
                    historyElement.innerHTML = 'Aucune partie jouée pour le moment';
                }
            }
            
            // Gestion des clics sur les choix du joueur
            choixJoueurButtons.forEach(button => {
                button.addEventListener('click', function() {
                    if (mancheTerminee) return;
                    
                    // Réinitialiser la sélection précédente
                    choixJoueurButtons.forEach(btn => btn.classList.remove('selected'));
                    
                    // Sélectionner le nouveau choix
                    this.classList.add('selected');
                    choixJoueur = this.id;
                    
                    // L'ordinateur fait son choix
                    choixOrdinateur = choixAleatoire();
                    
                    // Mettre à jour l'affichage de l'ordinateur
                    choixOrdinateurElements.forEach(el => {
                        el.classList.remove('active');
                        if (el.id === 'o' + choixOrdinateur) {
                            el.classList.add('active');
                        }
                    });
                    
                    // Déterminer le gagnant
                    const resultat = determinerGagnant(choixJoueur, choixOrdinateur);
                    
                    // Mettre à jour le score et le message
                    if (resultat === 'joueur') {
                        scoreJoueur++;
                        messageElement.textContent = `Vous gagnez! ${choixJoueur} bat ${choixOrdinateur}`;
                        messageElement.className = 'text-xl font-semibold text-green-400';
                    } else if (resultat === 'ordinateur') {
                        scoreOrdinateur++;
                        messageElement.textContent = `L'ordinateur gagne! ${choixOrdinateur} bat ${choixJoueur}`;
                        messageElement.className = 'text-xl font-semibold text-red-400';
                    } else {
                        messageElement.textContent = 'Égalité! Personne ne gagne';
                        messageElement.className = 'text-xl font-semibold text-yellow-400';
                    }
                    
                    // Ajouter à l'historique
                    ajouterHistorique(choixJoueur, choixOrdinateur, resultat);
                    
                    mettreAJourScore();
                    mancheTerminee = true;
                });
            });
            
            // Bouton tour suivant
            nextButton.addEventListener('click', function() {
                // Réinitialiser pour le prochain tour
                choixJoueurButtons.forEach(btn => btn.classList.remove('selected'));
                choixOrdinateurElements.forEach(el => el.classList.remove('active'));
                messageElement.textContent = 'A vous de jouer !';
                messageElement.className = 'text-xl font-semibold text-white';
                choixJoueur = null;
                choixOrdinateur = null;
                mancheTerminee = false;
            });
            
            // Bouton recommencer
            resetButton.addEventListener('click', function() {
                scoreJoueur = 0;
                scoreOrdinateur = 0;
                mettreAJourScore();
                choixJoueurButtons.forEach(btn => btn.classList.remove('selected'));
                choixOrdinateurElements.forEach(el => el.classList.remove('active'));
                messageElement.textContent = 'A vous de jouer !';
                messageElement.className = 'text-xl font-semibold text-white';
                choixJoueur = null;
                choixOrdinateur = null;
                mancheTerminee = false;
                historique = [];
                historyElement.innerHTML = 'Aucune partie jouée pour le moment';
            });
            
            // Initialisation
            mettreAJourScore();
        });