import { useEffect, useMemo, useState } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { PublicI18nContext } from './PublicI18nContext';
import { usePublicI18n } from './usePublicI18n';

const LANGUAGE_STORAGE_KEY = 'ticketchecker.public.language';
const supportedLanguages = ['es', 'en', 'fr', 'it', 'pt', 'ca'];
const languageOptions = [
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'ca', label: 'Català', flag: 'ca' }
];

const translations = {
  es: {
    language: 'Idioma',
    home: {
      tagline: 'Sorteo Solidario',
      adminLogin: 'Acceso administrador',
      heroAlt: 'Papeleta del sorteo ASPADIF',
      searchTitle: '¿Tienes premio?',
      searchSubtitle: 'Introduce el número de tu papeleta para verificar si has sido premiado en el concurso activo.',
      numberPlaceholder: 'Introduce tu número (ej.: 12345)',
      checkPrize: 'Consultar premio',
      prizesButton: 'Ver premios del sorteo {year}',
      prizesTitle: 'Premios del sorteo {year}',
      prizesIntro: 'Consulta los premios, su estado de envío y si ya tienen un número asignado.',
      loadingPrizes: 'Cargando premios...',
      prizeLoadError: 'No se pudo cargar el listado de premios.',
      noPrizes: 'Todavía no hay premios publicados para este sorteo.',
      noImage: 'Sin imagen',
      sent: 'Enviado',
      notSent: 'No enviado',
      drawingPending: 'Pendiente de sorteo',
      claimPending: 'Pendiente de reclamar',
      claimed: 'Reclamado',
      loginTitle: 'Acceso administrativo',
      loginDescription: 'Accede con tus credenciales de administrador para gestionar premios y números.',
      username: 'Usuario',
      usernamePlaceholder: 'Nombre de usuario',
      password: 'Contraseña',
      loginButton: 'Iniciar sesión',
      noPrizeSummary: 'Sin premio',
      noPrizeMessage: 'Este número no está premiado.',
      requiredData: 'Dato requerido',
      enterNumber: 'Por favor, introduce un número de papeleta.',
      verificationError: 'Error de verificación',
      verificationFailed: 'No se pudo verificar el número. Inténtalo de nuevo.',
      incompleteData: 'Datos incompletos',
      usernamePasswordRequired: 'El usuario y la contraseña son obligatorios.',
      authError: 'Error de autenticación',
      missingToken: 'El servidor no devolvió un token de autenticación.',
      accessGranted: 'Acceso concedido',
      welcome: 'Bienvenido/a, {name}',
      accessDenied: 'Acceso denegado',
      loginFailed: 'No se pudo iniciar sesión. Comprueba tus credenciales e inténtalo de nuevo.'
    },
    result: {
      unavailable: 'Resultado no disponible',
      notFound: 'No se encontró información del número consultado.',
      backHome: 'Volver al inicio',
      newCheck: 'Nueva consulta',
      ticketResult: 'Resultado para el boleto {number}',
      title: 'Resultado de la verificación',
      winner: '¡PREMIADO!',
      noPrize: 'Sin premio',
      number: 'Número consultado:',
      winnerMessage: '¡Felicidades! Este número tiene premio.',
      claimedMessage: 'Este premio ya ha sido reclamado.',
      prize: 'Tu premio',
      claimPrompt: 'Para recibir tu premio, completa el proceso de reclamación.',
      claimNow: 'Reclamar premio ahora',
      alreadyClaimed: 'Este premio ya ha sido reclamado',
      noPrizeDetails: 'Este número no tiene premio asignado en el concurso actual.',
      checkAnother: 'Consultar otro número'
    },
    claim: {
      title: 'Reclamar boleto {number}',
      subtitle: 'Completa tus datos para gestionar el envío.',
      name: 'Nombre completo *',
      contact: 'Contacto *',
      validationCode: 'Código de verificación del boleto *',
      codePlaceholder: 'Hasta 12 caracteres',
      codeHint: 'Si el código no es válido, no se podrá reclamar el premio.',
      invalidCode: 'El código no corresponde a este boleto. Comprueba el código impreso e inténtalo de nuevo.',
      alreadyClaimed: 'Este premio ya ha sido reclamado.',
      notFound: 'No se encontró un premio asignado a este número.',
      requestFailed: 'No se pudo enviar la reclamación. Inténtalo de nuevo.',
      address: 'Dirección de envío',
      proof: 'Comprobante (opcional)',
      cancel: 'Cancelar',
      submit: 'Enviar reclamación',
      requiredFields: 'Campos obligatorios',
      nameContactRequired: 'El nombre y el contacto son obligatorios.',
      requiredCode: 'Código obligatorio',
      codeLength: 'Introduce entre 5 y 12 caracteres del código impreso en el boleto.',
      sentTitle: 'Reclamación enviada',
      sentMessage: 'Hemos recibido tu solicitud de premio.',
      submitError: 'No se pudo enviar'
    },
    verify: {
      title: 'Verificar boleto',
      subtitle: 'Consulta si tu número tiene premio.',
      numberPlaceholder: 'Ejemplo: 12345',
      check: 'Verificar',
      requiredData: 'Dato requerido',
      enterNumber: 'Introduce un número de boleto.',
      error: 'Error de verificación',
      verificationFailed: 'No se pudo verificar el número. Inténtalo de nuevo.',
      completed: 'Consulta completada.'
    }
  },
  en: {
    language: 'Language',
    home: {
      tagline: 'Charity Raffle',
      adminLogin: 'Admin access',
      heroAlt: 'ASPADIF raffle ticket',
      searchTitle: 'Have you won a prize?',
      searchSubtitle: 'Enter your ticket number to check whether it has won in the current draw.',
      numberPlaceholder: 'Enter your number (e.g. 12345)',
      checkPrize: 'Check prize',
      prizesButton: 'View prizes for the {year} draw',
      prizesTitle: 'Prizes for the {year} draw',
      prizesIntro: 'View the prizes, their shipping status, and whether a number has been assigned.',
      loadingPrizes: 'Loading prizes...',
      prizeLoadError: 'The prize list could not be loaded.',
      noPrizes: 'No prizes have been published for this draw yet.',
      noImage: 'No image',
      sent: 'Shipped',
      notSent: 'Not shipped',
      drawingPending: 'Awaiting draw',
      claimPending: 'Awaiting claim',
      claimed: 'Claimed',
      loginTitle: 'Administrator access',
      loginDescription: 'Sign in with your administrator credentials to manage prizes and numbers.',
      username: 'Username',
      usernamePlaceholder: 'Username',
      password: 'Password',
      loginButton: 'Sign in',
      noPrizeSummary: 'No prize',
      noPrizeMessage: 'This number has not won a prize.',
      requiredData: 'Required information',
      enterNumber: 'Please enter a ticket number.',
      verificationError: 'Verification error',
      verificationFailed: 'The number could not be verified. Please try again.',
      incompleteData: 'Incomplete information',
      usernamePasswordRequired: 'Username and password are required.',
      authError: 'Authentication error',
      missingToken: 'The server did not return an authentication token.',
      accessGranted: 'Access granted',
      welcome: 'Welcome, {name}',
      accessDenied: 'Access denied',
      loginFailed: 'Sign-in failed. Check your credentials and try again.'
    },
    result: {
      unavailable: 'Result unavailable',
      notFound: 'No information was found for the requested number.',
      backHome: 'Back to home',
      newCheck: 'Check another ticket',
      ticketResult: 'Result for ticket {number}',
      title: 'Verification result',
      winner: 'WINNER!',
      noPrize: 'No prize',
      number: 'Ticket number:',
      winnerMessage: 'Congratulations! This number has won a prize.',
      claimedMessage: 'This prize has already been claimed.',
      prize: 'Your prize',
      claimPrompt: 'To receive your prize, complete the claim process.',
      claimNow: 'Claim your prize now',
      alreadyClaimed: 'This prize has already been claimed',
      noPrizeDetails: 'This number has no prize assigned in the current draw.',
      checkAnother: 'Check another number'
    },
    claim: {
      title: 'Claim ticket {number}',
      subtitle: 'Enter your details to arrange prize delivery.',
      name: 'Full name *',
      contact: 'Contact details *',
      validationCode: 'Ticket verification code *',
      codePlaceholder: 'Up to 12 characters',
      codeHint: 'The prize cannot be claimed if the code is invalid.',
      invalidCode: 'The code does not match this ticket. Check the printed code and try again.',
      alreadyClaimed: 'This prize has already been claimed.',
      notFound: 'No prize was found for this ticket number.',
      requestFailed: 'The claim could not be submitted. Please try again.',
      address: 'Delivery address',
      proof: 'Proof document (optional)',
      cancel: 'Cancel',
      submit: 'Submit claim',
      requiredFields: 'Required fields',
      nameContactRequired: 'Name and contact details are required.',
      requiredCode: 'Verification code required',
      codeLength: 'Enter 5 to 12 characters from the code printed on the ticket.',
      sentTitle: 'Claim submitted',
      sentMessage: 'We have received your prize claim.',
      submitError: 'Could not submit claim'
    },
    verify: {
      title: 'Verify ticket',
      subtitle: 'Check whether your number has won a prize.',
      numberPlaceholder: 'Example: 12345',
      check: 'Verify',
      requiredData: 'Required information',
      enterNumber: 'Enter a ticket number.',
      error: 'Verification error',
      verificationFailed: 'The number could not be verified. Please try again.',
      completed: 'Check completed.'
    }
  },
  fr: {
    language: 'Langue',
    home: {
      tagline: 'Tombola solidaire',
      adminLogin: 'Accès administrateur',
      heroAlt: 'Billet de la tombola ASPADIF',
      searchTitle: 'Avez-vous gagné un prix ?',
      searchSubtitle: 'Saisissez le numéro de votre billet pour vérifier s’il est gagnant au tirage en cours.',
      numberPlaceholder: 'Saisissez votre numéro (ex. : 12345)',
      checkPrize: 'Vérifier le prix',
      prizesButton: 'Voir les prix du tirage {year}',
      prizesTitle: 'Prix du tirage {year}',
      prizesIntro: 'Consultez les prix, leur état d’expédition et l’attribution éventuelle d’un numéro.',
      loadingPrizes: 'Chargement des prix...',
      prizeLoadError: 'Impossible de charger la liste des prix.',
      noPrizes: 'Aucun prix n’a encore été publié pour ce tirage.',
      noImage: 'Aucune image',
      sent: 'Expédié',
      notSent: 'Non expédié',
      drawingPending: 'En attente du tirage',
      claimPending: 'En attente de réclamation',
      claimed: 'Réclamé',
      loginTitle: 'Accès administrateur',
      loginDescription: 'Connectez-vous avec vos identifiants administrateur pour gérer les prix et les numéros.',
      username: 'Nom d’utilisateur',
      usernamePlaceholder: 'Nom d’utilisateur',
      password: 'Mot de passe',
      loginButton: 'Se connecter',
      noPrizeSummary: 'Aucun prix',
      noPrizeMessage: 'Ce numéro n’est pas gagnant.',
      requiredData: 'Information requise',
      enterNumber: 'Veuillez saisir un numéro de billet.',
      verificationError: 'Erreur de vérification',
      verificationFailed: 'Impossible de vérifier le numéro. Veuillez réessayer.',
      incompleteData: 'Informations incomplètes',
      usernamePasswordRequired: 'Le nom d’utilisateur et le mot de passe sont obligatoires.',
      authError: 'Erreur d’authentification',
      missingToken: 'Le serveur n’a pas renvoyé de jeton d’authentification.',
      accessGranted: 'Accès autorisé',
      welcome: 'Bienvenue, {name}',
      accessDenied: 'Accès refusé',
      loginFailed: 'Connexion impossible. Vérifiez vos identifiants et réessayez.'
    },
    result: {
      unavailable: 'Résultat indisponible',
      notFound: 'Aucune information trouvée pour le numéro consulté.',
      backHome: 'Retour à l’accueil',
      newCheck: 'Nouvelle vérification',
      ticketResult: 'Résultat du billet {number}',
      title: 'Résultat de la vérification',
      winner: 'GAGNANT !',
      noPrize: 'Aucun prix',
      number: 'Numéro du billet :',
      winnerMessage: 'Félicitations ! Ce numéro a gagné un prix.',
      claimedMessage: 'Ce prix a déjà été réclamé.',
      prize: 'Votre prix',
      claimPrompt: 'Pour recevoir votre prix, veuillez compléter la procédure de réclamation.',
      claimNow: 'Réclamer le prix maintenant',
      alreadyClaimed: 'Ce prix a déjà été réclamé',
      noPrizeDetails: 'Aucun prix n’est attribué à ce numéro pour le tirage en cours.',
      checkAnother: 'Vérifier un autre numéro'
    },
    claim: {
      title: 'Réclamer le billet {number}',
      subtitle: 'Renseignez vos coordonnées pour organiser l’envoi.',
      name: 'Nom complet *',
      contact: 'Coordonnées *',
      validationCode: 'Code de vérification du billet *',
      codePlaceholder: 'Jusqu’à 12 caractères',
      codeHint: 'Le prix ne peut pas être réclamé si le code est invalide.',
      invalidCode: 'Le code ne correspond pas à ce billet. Vérifiez le code imprimé et réessayez.',
      alreadyClaimed: 'Ce prix a déjà été réclamé.',
      notFound: 'Aucun prix n’a été trouvé pour ce numéro.',
      requestFailed: 'Impossible d’envoyer la réclamation. Veuillez réessayer.',
      address: 'Adresse de livraison',
      proof: 'Justificatif (facultatif)',
      cancel: 'Annuler',
      submit: 'Envoyer la réclamation',
      requiredFields: 'Champs obligatoires',
      nameContactRequired: 'Le nom et les coordonnées sont obligatoires.',
      requiredCode: 'Code obligatoire',
      codeLength: 'Saisissez 5 à 12 caractères du code imprimé sur le billet.',
      sentTitle: 'Réclamation envoyée',
      sentMessage: 'Nous avons reçu votre demande de prix.',
      submitError: 'Envoi impossible'
    },
    verify: {
      title: 'Vérifier un billet',
      subtitle: 'Vérifiez si votre numéro a gagné un prix.',
      numberPlaceholder: 'Exemple : 12345',
      check: 'Vérifier',
      requiredData: 'Information requise',
      enterNumber: 'Saisissez un numéro de billet.',
      error: 'Erreur de vérification',
      verificationFailed: 'Impossible de vérifier le numéro. Veuillez réessayer.',
      completed: 'Vérification terminée.'
    }
  },
  it: {
    language: 'Lingua',
    home: {
      tagline: 'Lotteria solidale',
      adminLogin: 'Accesso amministratore',
      heroAlt: 'Biglietto della lotteria ASPADIF',
      searchTitle: 'Hai vinto un premio?',
      searchSubtitle: 'Inserisci il numero del biglietto per verificare se è vincente nell’estrazione attiva.',
      numberPlaceholder: 'Inserisci il numero (es. 12345)',
      checkPrize: 'Verifica premio',
      prizesButton: 'Vedi i premi dell’estrazione {year}',
      prizesTitle: 'Premi dell’estrazione {year}',
      prizesIntro: 'Consulta i premi, lo stato della spedizione e l’eventuale assegnazione di un numero.',
      loadingPrizes: 'Caricamento dei premi...',
      prizeLoadError: 'Impossibile caricare l’elenco dei premi.',
      noPrizes: 'Non sono ancora stati pubblicati premi per questa estrazione.',
      noImage: 'Nessuna immagine',
      sent: 'Spedito',
      notSent: 'Non spedito',
      drawingPending: 'In attesa dell’estrazione',
      claimPending: 'In attesa di reclamo',
      claimed: 'Reclamato',
      loginTitle: 'Accesso amministratore',
      loginDescription: 'Accedi con le credenziali di amministratore per gestire premi e numeri.',
      username: 'Nome utente',
      usernamePlaceholder: 'Nome utente',
      password: 'Password',
      loginButton: 'Accedi',
      noPrizeSummary: 'Nessun premio',
      noPrizeMessage: 'Questo numero non ha vinto un premio.',
      requiredData: 'Dato obbligatorio',
      enterNumber: 'Inserisci il numero del biglietto.',
      verificationError: 'Errore di verifica',
      verificationFailed: 'Impossibile verificare il numero. Riprova.',
      incompleteData: 'Dati incompleti',
      usernamePasswordRequired: 'Nome utente e password sono obbligatori.',
      authError: 'Errore di autenticazione',
      missingToken: 'Il server non ha restituito un token di autenticazione.',
      accessGranted: 'Accesso consentito',
      welcome: 'Benvenuto/a, {name}',
      accessDenied: 'Accesso negato',
      loginFailed: 'Accesso non riuscito. Controlla le credenziali e riprova.'
    },
    result: {
      unavailable: 'Risultato non disponibile',
      notFound: 'Non sono state trovate informazioni per il numero richiesto.',
      backHome: 'Torna alla home',
      newCheck: 'Nuova verifica',
      ticketResult: 'Risultato del biglietto {number}',
      title: 'Risultato della verifica',
      winner: 'VINCITORE!',
      noPrize: 'Nessun premio',
      number: 'Numero del biglietto:',
      winnerMessage: 'Congratulazioni! Questo numero ha vinto un premio.',
      claimedMessage: 'Questo premio è già stato reclamato.',
      prize: 'Il tuo premio',
      claimPrompt: 'Per ricevere il premio, completa la procedura di reclamo.',
      claimNow: 'Reclama subito il premio',
      alreadyClaimed: 'Questo premio è già stato reclamato',
      noPrizeDetails: 'A questo numero non è assegnato alcun premio nell’estrazione attuale.',
      checkAnother: 'Verifica un altro numero'
    },
    claim: {
      title: 'Reclama il biglietto {number}',
      subtitle: 'Inserisci i tuoi dati per organizzare la consegna.',
      name: 'Nome completo *',
      contact: 'Contatto *',
      validationCode: 'Codice di verifica del biglietto *',
      codePlaceholder: 'Fino a 12 caratteri',
      codeHint: 'Non è possibile reclamare il premio se il codice non è valido.',
      invalidCode: 'Il codice non corrisponde a questo biglietto. Controlla il codice stampato e riprova.',
      alreadyClaimed: 'Questo premio è già stato reclamato.',
      notFound: 'Non è stato trovato alcun premio per questo numero.',
      requestFailed: 'Non è stato possibile inviare il reclamo. Riprova.',
      address: 'Indirizzo di consegna',
      proof: 'Documento giustificativo (facoltativo)',
      cancel: 'Annulla',
      submit: 'Invia reclamo',
      requiredFields: 'Campi obbligatori',
      nameContactRequired: 'Nome e contatto sono obbligatori.',
      requiredCode: 'Codice obbligatorio',
      codeLength: 'Inserisci da 5 a 12 caratteri del codice stampato sul biglietto.',
      sentTitle: 'Reclamo inviato',
      sentMessage: 'Abbiamo ricevuto la tua richiesta del premio.',
      submitError: 'Invio non riuscito'
    },
    verify: {
      title: 'Verifica biglietto',
      subtitle: 'Controlla se il tuo numero ha vinto un premio.',
      numberPlaceholder: 'Esempio: 12345',
      check: 'Verifica',
      requiredData: 'Dato obbligatorio',
      enterNumber: 'Inserisci il numero del biglietto.',
      error: 'Errore di verifica',
      verificationFailed: 'Impossibile verificare il numero. Riprova.',
      completed: 'Verifica completata.'
    }
  },
  pt: {
    language: 'Idioma',
    home: {
      tagline: 'Sorteio solidário',
      adminLogin: 'Acesso do administrador',
      heroAlt: 'Bilhete do sorteio ASPADIF',
      searchTitle: 'Ganhou um prémio?',
      searchSubtitle: 'Introduza o número do seu bilhete para verificar se foi premiado no sorteio atual.',
      numberPlaceholder: 'Introduza o número (ex.: 12345)',
      checkPrize: 'Consultar prémio',
      prizesButton: 'Ver prémios do sorteio de {year}',
      prizesTitle: 'Prémios do sorteio de {year}',
      prizesIntro: 'Consulte os prémios, o estado do envio e se já têm um número atribuído.',
      loadingPrizes: 'A carregar prémios...',
      prizeLoadError: 'Não foi possível carregar a lista de prémios.',
      noPrizes: 'Ainda não foram publicados prémios para este sorteio.',
      noImage: 'Sem imagem',
      sent: 'Enviado',
      notSent: 'Não enviado',
      drawingPending: 'A aguardar sorteio',
      claimPending: 'A aguardar reclamação',
      claimed: 'Reclamado',
      loginTitle: 'Acesso administrativo',
      loginDescription: 'Entre com as suas credenciais de administrador para gerir prémios e números.',
      username: 'Utilizador',
      usernamePlaceholder: 'Nome de utilizador',
      password: 'Palavra-passe',
      loginButton: 'Iniciar sessão',
      noPrizeSummary: 'Sem prémio',
      noPrizeMessage: 'Este número não foi premiado.',
      requiredData: 'Dado obrigatório',
      enterNumber: 'Introduza o número do bilhete.',
      verificationError: 'Erro de verificação',
      verificationFailed: 'Não foi possível verificar o número. Tente novamente.',
      incompleteData: 'Dados incompletos',
      usernamePasswordRequired: 'O utilizador e a palavra-passe são obrigatórios.',
      authError: 'Erro de autenticação',
      missingToken: 'O servidor não devolveu um token de autenticação.',
      accessGranted: 'Acesso concedido',
      welcome: 'Bem-vindo/a, {name}',
      accessDenied: 'Acesso negado',
      loginFailed: 'Não foi possível iniciar sessão. Verifique as credenciais e tente novamente.'
    },
    result: {
      unavailable: 'Resultado indisponível',
      notFound: 'Não foram encontradas informações para o número consultado.',
      backHome: 'Voltar ao início',
      newCheck: 'Nova consulta',
      ticketResult: 'Resultado do bilhete {number}',
      title: 'Resultado da verificação',
      winner: 'PREMIADO!',
      noPrize: 'Sem prémio',
      number: 'Número do bilhete:',
      winnerMessage: 'Parabéns! Este número foi premiado.',
      claimedMessage: 'Este prémio já foi reclamado.',
      prize: 'O seu prémio',
      claimPrompt: 'Para receber o prémio, conclua o processo de reclamação.',
      claimNow: 'Reclamar prémio agora',
      alreadyClaimed: 'Este prémio já foi reclamado',
      noPrizeDetails: 'Este número não tem prémio atribuído no sorteio atual.',
      checkAnother: 'Consultar outro número'
    },
    claim: {
      title: 'Reclamar bilhete {number}',
      subtitle: 'Preencha os seus dados para tratar do envio.',
      name: 'Nome completo *',
      contact: 'Contacto *',
      validationCode: 'Código de verificação do bilhete *',
      codePlaceholder: 'Até 12 caracteres',
      codeHint: 'Não será possível reclamar o prémio se o código for inválido.',
      invalidCode: 'O código não corresponde a este bilhete. Verifique o código impresso e tente novamente.',
      alreadyClaimed: 'Este prémio já foi reclamado.',
      notFound: 'Não foi encontrado nenhum prémio para este número.',
      requestFailed: 'Não foi possível enviar a reclamação. Tente novamente.',
      address: 'Morada de envio',
      proof: 'Comprovativo (opcional)',
      cancel: 'Cancelar',
      submit: 'Enviar reclamação',
      requiredFields: 'Campos obrigatórios',
      nameContactRequired: 'O nome e o contacto são obrigatórios.',
      requiredCode: 'Código obrigatório',
      codeLength: 'Introduza entre 5 e 12 caracteres do código impresso no bilhete.',
      sentTitle: 'Reclamação enviada',
      sentMessage: 'Recebemos o seu pedido de prémio.',
      submitError: 'Não foi possível enviar'
    },
    verify: {
      title: 'Verificar bilhete',
      subtitle: 'Consulte se o seu número tem prémio.',
      numberPlaceholder: 'Exemplo: 12345',
      check: 'Verificar',
      requiredData: 'Dado obrigatório',
      enterNumber: 'Introduza o número do bilhete.',
      error: 'Erro de verificação',
      verificationFailed: 'Não foi possível verificar o número. Tente novamente.',
      completed: 'Consulta concluída.'
    }
  },
  ca: {
    language: 'Idioma',
    home: {
      tagline: 'Sorteig solidari',
      adminLogin: 'Accés d’administració',
      heroAlt: 'Butlleta del sorteig ASPADIF',
      searchTitle: 'Tens premi?',
      searchSubtitle: 'Introdueix el número de la teva butlleta per comprovar si ha estat premiada en el sorteig actiu.',
      numberPlaceholder: 'Introdueix el número (p. ex.: 12345)',
      checkPrize: 'Consultar premi',
      prizesButton: 'Veure els premis del sorteig {year}',
      prizesTitle: 'Premis del sorteig {year}',
      prizesIntro: 'Consulta els premis, l’estat de l’enviament i si ja tenen un número assignat.',
      loadingPrizes: 'Carregant els premis...',
      prizeLoadError: 'No s’ha pogut carregar la llista de premis.',
      noPrizes: 'Encara no s’han publicat premis per a aquest sorteig.',
      noImage: 'Sense imatge',
      sent: 'Enviat',
      notSent: 'No enviat',
      drawingPending: 'Pendent del sorteig',
      claimPending: 'Pendent de reclamar',
      claimed: 'Reclamat',
      loginTitle: 'Accés d’administració',
      loginDescription: 'Accedeix amb les teves credencials d’administració per gestionar premis i números.',
      username: 'Nom d’usuari',
      usernamePlaceholder: 'Nom d’usuari',
      password: 'Contrasenya',
      loginButton: 'Inicia la sessió',
      noPrizeSummary: 'Sense premi',
      noPrizeMessage: 'Aquest número no té premi.',
      requiredData: 'Dada obligatòria',
      enterNumber: 'Introdueix un número de butlleta.',
      verificationError: 'Error de verificació',
      verificationFailed: 'No s’ha pogut verificar el número. Torna-ho a provar.',
      incompleteData: 'Dades incompletes',
      usernamePasswordRequired: 'El nom d’usuari i la contrasenya són obligatoris.',
      authError: 'Error d’autenticació',
      missingToken: 'El servidor no ha retornat cap testimoni d’autenticació.',
      accessGranted: 'Accés concedit',
      welcome: 'Et donem la benvinguda, {name}',
      accessDenied: 'Accés denegat',
      loginFailed: 'No s’ha pogut iniciar la sessió. Comprova les credencials i torna-ho a provar.'
    },
    result: {
      unavailable: 'Resultat no disponible',
      notFound: 'No s’ha trobat informació del número consultat.',
      backHome: 'Torna a l’inici',
      newCheck: 'Nova consulta',
      ticketResult: 'Resultat de la butlleta {number}',
      title: 'Resultat de la verificació',
      winner: 'PREMIAT!',
      noPrize: 'Sense premi',
      number: 'Número consultat:',
      winnerMessage: 'Felicitats! Aquest número té premi.',
      claimedMessage: 'Aquest premi ja s’ha reclamat.',
      prize: 'El teu premi',
      claimPrompt: 'Per rebre el premi, completa el procés de reclamació.',
      claimNow: 'Reclama el premi ara',
      alreadyClaimed: 'Aquest premi ja s’ha reclamat',
      noPrizeDetails: 'Aquest número no té cap premi assignat en el sorteig actual.',
      checkAnother: 'Consulta un altre número'
    },
    claim: {
      title: 'Reclama la butlleta {number}',
      subtitle: 'Introdueix les teves dades per gestionar l’enviament.',
      name: 'Nom complet *',
      contact: 'Contacte *',
      validationCode: 'Codi de verificació de la butlleta *',
      codePlaceholder: 'Fins a 12 caràcters',
      codeHint: 'Si el codi no és vàlid, no es podrà reclamar el premi.',
      invalidCode: 'El codi no correspon a aquesta butlleta. Comprova el codi imprès i torna-ho a provar.',
      alreadyClaimed: 'Aquest premi ja s’ha reclamat.',
      notFound: 'No s’ha trobat cap premi assignat a aquest número.',
      requestFailed: 'No s’ha pogut enviar la reclamació. Torna-ho a provar.',
      address: 'Adreça d’enviament',
      proof: 'Justificant (opcional)',
      cancel: 'Cancel·la',
      submit: 'Envia la reclamació',
      requiredFields: 'Camps obligatoris',
      nameContactRequired: 'El nom i el contacte són obligatoris.',
      requiredCode: 'Codi obligatori',
      codeLength: 'Introdueix entre 5 i 12 caràcters del codi imprès a la butlleta.',
      sentTitle: 'Reclamació enviada',
      sentMessage: 'Hem rebut la teva sol·licitud del premi.',
      submitError: 'No s’ha pogut enviar'
    },
    verify: {
      title: 'Verifica la butlleta',
      subtitle: 'Comprova si el teu número té premi.',
      numberPlaceholder: 'Exemple: 12345',
      check: 'Verifica',
      requiredData: 'Dada obligatòria',
      enterNumber: 'Introdueix un número de butlleta.',
      error: 'Error de verificació',
      verificationFailed: 'No s’ha pogut verificar el número. Torna-ho a provar.',
      completed: 'Consulta completada.'
    }
  }
};

export const PublicI18nProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'es';
  });

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: (key, params = {}) => {
      const translation = key.split('.').reduce((value, part) => value?.[part], translations[language]);
      if (typeof translation !== 'string') return key;
      return translation.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
    }
  }), [language]);

  return <PublicI18nContext.Provider value={value}>{children}</PublicI18nContext.Provider>;
};

export const PublicLanguageSelector = () => {
  const { language, setLanguage, t } = usePublicI18n();

  const renderFlag = (option) => (
    option.flag === 'ca' ? (
      <svg className="public-language-flag" viewBox="0 0 18 12" aria-hidden="true">
        <rect width="18" height="12" fill="#f5c400" />
        <path d="M0 1.2h18M0 3.6h18M0 8.4h18M0 10.8h18" stroke="#c8102e" strokeWidth="1.2" />
      </svg>
    ) : (
      <span className="public-language-flag" aria-hidden="true">{option.flag}</span>
    )
  );
  const renderLanguageOption = (option) => (
    <span className="public-language-option">
      {renderFlag(option)}
      <span>{option.label}</span>
    </span>
  );

  return (
    <div className="public-language-selector">
      <label htmlFor="public-language">{t('language')}</label>
      <Dropdown
        inputId="public-language"
        value={language}
        options={languageOptions}
        optionLabel="label"
        optionValue="code"
        onChange={(event) => setLanguage(event.value)}
        itemTemplate={renderLanguageOption}
        valueTemplate={(option) => option ? renderLanguageOption(option) : null}
        className="public-language-dropdown"
        aria-label={t('language')}
      />
    </div>
  );
};
