(() => {
  const controlsScriptUrl = document.currentScript?.src;
  const storageKeys = {
    language: "finora.language",
    theme: "finora.theme",
  };
  const transitionStorageKey = "finora.page-transition";
  const languages = ["pt-AO", "en", "fr", "zh-CN"];
  const translations = {
    en: {
      "Não existem notificações novas.": "No new notifications.",
      "Terminar sessão": "Sign out",
      "Não foi possível terminar sessão.": "Could not sign out.",
      "Factura vencida": "Overdue invoice",
      "Perfil de Carlos Pacavira": "Carlos Pacavira's profile",
      "Perfil do utilizador": "User profile",
      "Fechar": "Close",
      "Crie, acompanhe e gerencie todas as suas facturas num só lugar.": "Create, track, and manage all your invoices in one place.",
      "Uma visão clara da sua receita, facturas e pagamentos recebidos.": "A clear view of your revenue, invoices, and received payments.",
      "Uma visão clara da sua receita, facturas e pagamentos recebidos": "A clear view of your revenue, invoices, and received payments.",
      "Pessoas com acesso": "People with access",
      "Utilizadores activos": "Active users",
      "Convites pendentes": "Pending invitations",
      "Última actividade": "Last activity",
      "A aguardar aceitação": "Awaiting acceptance",
      "Todos os módulos": "All modules",
      "Facturação e relatórios": "Invoicing and reports",
      "Facturação e clientes": "Invoicing and clients",
      "Apenas leitura": "Read only",
      "Criar workflow": "Create workflow",
      "Comece a automatizar tarefas": "Start automating tasks",
      "Criar o primeiro workflow": "Create your first workflow",
      "Histórico de execuções": "Execution history",
      "Tarefas de acompanhamento": "Follow-up tasks",
      "Total faturado": "Total invoiced",
      "Pessoas com acesso à empresa": "People with company access",
      "Acesso total à empresa": "Full company access",
      "Uma plataforma de contabilidade": "An accounting platform",
      "moderna, segura e acessível.": "modern, secure, and accessible.",
      "Finora . Aplicativo de faturação": "Finora · Invoicing app",
      "Bem-vindo de volta": "Welcome back",
      "Entre com o email associado à sua conta.": "Sign in with the email associated with your account.",
      "Email": "Email",
      "Lembrar-me": "Remember me",
      "Esqueceu a palavra-passe": "Forgot password",
      "Após entrar, as permissões da sua conta determinam o acesso ao portal do cliente ou a à Área administrativa.": "Your account permissions determine access to the client portal or administration area.",
      "Precisa de ajuda?": "Need help?",
      "Contacte a Finora.": "Contact Finora.",
      "Acesso seguro . Privacidade . Termos de utilização": "Secure access · Privacy · Terms of use",
      "Inovação": "Innovation",
      "Consulte as suas faturas e descarregue os documentos em PDF.": "View your invoices and download PDF documents.",
      "Parceria": "Partnership",
      "Pague com confiança e acompanhe o estado de cada pagamento.": "Pay with confidence and track each payment.",
      "Crescimento": "Growth",
      "Acesso protegido & tudo a tempo e hora": "Protected access, right on time",
      "Recuperar acesso": "Recover access",
      "Esqueceu a palavra-passe?": "Forgot your password?",
      "Introduza o email associado à sua conta para recuperar o acesso.": "Enter the email associated with your account to recover access.",
      "Enviar instruções": "Send instructions",
      "Por segurança, certifique que o seu email esteja correto antes de enviar as instruções de recuperação.": "For security, make sure your email is correct before sending recovery instructions.",
      "Voltar ao login": "Back to sign in",
      "Definir nova palavra-passe": "Set a new password",
      "Crie uma palavra-passe única, diferente da anterior, para proteger a sua conta.": "Create a unique password, different from your previous one, to protect your account.",
      "Nova palavra-passe": "New password",
      "Confirmar palavra-passe": "Confirm password",
      "A palavra-passe deve incluir:": "Your password must include:",
      "Pelo menos 8 caracteres": "At least 8 characters",
      "Uma letra maiúscula e uma minúscula": "One uppercase and one lowercase letter",
      "Um número e um carácter especial": "One number and one special character",
      "Guardar nova palavra-passe": "Save new password",
      "Consulte o seu email": "Check your email",
      "Se o email indicado estiver associado a uma conta, receberá uma ligação para definir uma nova palavra-passe.": "If the email is associated with an account, you will receive a link to set a new password.",
      "Não recebeu instruções?": "Didn't receive instructions?",
      "Verifique a pasta de spam e aguarde alguns minutos. Pode voltar atrás para confirmar o email e tentar novamente.": "Check your spam folder and wait a few minutes. You can go back to confirm the email and try again.",
      "Tentar com outro email": "Try another email",
      "Idioma": "Language",
      "Login": "Sign in",
      "Introduza o seu email": "Enter your email",
      "Introduza a sua palavra-passe": "Enter your password",
      "Mostrar palavra-passe": "Show password",
      "Mais controlo. Mais Eficiência. Um parceiro para o seu crescimento": "More control. More efficiency. A partner in your growth.",
      "Dashboard | Finora": "Dashboard | Finora",
      "Facturas | Finora": "Invoices | Finora",
      "Utilizadores e permissões | Finora": "Users and permissions | Finora",
      "Workflow | Finora": "Workflow | Finora",
      "Empresas | Finora": "Companies | Finora",
      "Clientes | Finora": "Clients | Finora",
      "Produtos | Finora": "Products | Finora",
      "Pagamentos | Finora": "Payments | Finora",
      "Subscrições | Finora": "Subscriptions | Finora",
      "Relatórios | Finora": "Reports | Finora",
      "Logística | Finora": "Logistics | Finora",
      "Opções | Finora": "Settings | Finora",
      "Login | Finora": "Sign in | Finora",
      "Recuperar palavra-passe | Finora": "Recover password | Finora",
      "Definir nova palavra-passe | Finora": "Set a new password | Finora",
      "Consulte o seu email | Finora": "Check your email | Finora",
      "Toda a receita": "All revenue",
      "Receita total": "Total revenue",
      "Total faturado": "Total invoiced",
      "Facturas recentes": "Recent invoices",
      "Ver todas as facturas": "View all invoices",
      "Ver todas as notificações": "View all notifications",
      "Número de Factura": "Invoice number",
      "Cliente": "Client",
      "Quantia": "Amount",
      "Data de vencimento": "Due date",
      "Acção": "Action",
      "Pago": "Paid",
      "Pendente": "Pending",
      "Rascunho": "Draft",
      "Exportar": "Export",
      "Este mês": "This month",
      "Este Mês": "This month",
      "Todos os valores em Kwanza": "All amounts in Kwanza",
      "Total de utilizadores": "Total users",
      "Activos": "Active",
      "Activo": "Active",
      "Gestora": "Manager",
      "Contabilista": "Accountant",
      "Convite pendente": "Invitation pending",
      "Função": "Role",
      "Acções": "Actions",
      "A mostrar 6 utilizadores": "Showing 6 users",
      "Os seus workflows": "Your workflows",
      "Workflows criados": "Workflows created",
      "Activos": "Active",
      "Execuções": "Runs",
      "Tarefas abertas": "Open tasks",
      "AUTOMAÇÕES FINORA": "FINORA AUTOMATIONS",
      "Automatize tarefas usando eventos e acções da Finora.": "Automate tasks using Finora events and actions.",
      "Configure o evento, as condições e as acções de cada regra.": "Configure the event, conditions, and actions for each rule.",
      "Crie um workflow para reagir a facturas ou convites de utilizadores.": "Create a workflow to respond to invoices or user invitations.",
      "A executar automaticamente": "Running automatically",
      "Inclui execuções de teste": "Includes test runs",
      "Criadas pelas automações": "Created by automations",
      "Itens criados pelos workflows.": "Items created by workflows.",
      "Actividade recente e resultados dos testes.": "Recent activity and test results.",
      "Regras guardadas neste navegador": "Rules saved in this browser",
      "Eliminar workflow?": "Delete workflow?",
      "Eliminar workflow": "Delete workflow",
      "As funções definem as acções disponíveis para cada utilizador.": "Roles define the actions available to each user.",
      "Consulta informações e relatórios sem alterar dados.": "View information and reports without making changes.",
      "Cria e acompanha facturas, pagamentos e dados de clientes.": "Create and track invoices, payments, and client information.",
      "Gere facturação, clientes, produtos e acompanha relatórios.": "Manage invoicing, clients, products, and reports.",
      "Preencha os dados para adicionar um utilizador à empresa.": "Complete the details to add a user to the company.",
      "Defina um perfil e os módulos a que terá acesso.": "Define a role and the modules it can access.",
      "Os dados desta demonstração ficam apenas nesta página.": "Demonstration data is stored on this page only.",
      "Os perfis e permissões desta demonstração são guardados apenas nesta página.": "Demonstration roles and permissions are stored on this page only.",
      "Seleccione um utilizador para editar ou eliminar.": "Select a user to edit or delete.",
      "Seleccione um perfil para editar ou eliminar.": "Select a role to edit or delete.",
      "Esta acção não pode ser desfeita.": "This action cannot be undone.",
      "A mostrar 6 utilizadores": "Showing 6 users",
      "Convite enviado há 2 dias": "Invitation sent 2 days ago",
      "Enviar notificações de pagamentos": "Send payment notifications",
      "24 facturas aguardando pagamento": "24 invoices awaiting payment",
      "8 facturas vencidas": "8 overdue invoices",
      "6 facturas vencidas": "6 overdue invoices",
      "6 facturas em atraso totalizam 8,240.00 Kz. Envie uma notificação para ajudar os clientes a manter os pagamentos em ordem.": "6 overdue invoices total 8,240.00 Kz. Send a reminder to help clients keep payments on track.",
      "Adicione os serviços, reveja os valores e crie uma nova factura.": "Add services, review the amounts, and create a new invoice.",
      "da receita arrecadada": "of revenue collected",
      "Não vencido": "Not overdue",
      "Mês passado": "Last month",
      "Diário⌄": "Daily⌄",
      "Agregado": "Collected",
      "Editar factura": "Edit invoice",
      "ADMINISTRAÇÃO · ST. ANDREWS": "ADMINISTRATION · ST. ANDREWS",
      "Produto / serviço": "Product / service",
      "Identidade de marca": "Brand identity",
      "Serviços de faturação": "Invoicing services",
      "Sem imposto · 0%": "No tax · 0%",
      "Imposto · 7%": "Tax · 7%",
      "Imposto · 14%": "Tax · 14%",
      "Imposto / desconto": "Tax / discount",
      "Enviar a factura por e-mail após a criação": "Email the invoice after creation",
      "O envio por e-mail depende da configuração do serviço de faturação.": "Email delivery depends on the invoicing service configuration.",
      "Número da factura": "Invoice number",
      "Gerir empresas": "Manage companies",
      "Consulte indicadores e relatórios da sua faturação.": "View invoicing metrics and reports.",
      "Consulte e gira os clientes da sua empresa.": "View and manage your company's clients.",
      "Acompanhe os pagamentos recebidos pela sua empresa.": "Track payments received by your company.",
      "Acesso actualmente activo": "Currently active access",
      "Acesso total à empresa, incluindo gestão de utilizadores e permissões.": "Full company access, including user and permission management.",
      "Acompanhe as expedições, entregas e operações logísticas da sua empresa.": "Track your company's shipments, deliveries, and logistics.",
      "Acompanhe os pagamentos recebidos pela sua empresa.": "Track payments received by your company.",
      "Ajuda e suporte": "Help and support",
      "Administrador": "Administrator",
      "Adicionar linha": "Add line",
      "Aguardando pagamento": "Awaiting payment",
      "Atrasado": "Overdue",
      "Cancelar": "Cancel",
      "Clientes": "Clients",
      "Como prefere chamar esta aplicação?": "What would you like to call this application?",
      "Consultar e gerir os clientes da sua empresa.": "View and manage your company's clients.",
      "Controle quem tem acesso à sua empresa e o que cada pessoa pode fazer.": "Control who has access to your company and what each person can do.",
      "Criar factura": "Create invoice",
      "Criar perfil": "Create profile",
      "Criar utilizador": "Create user",
      "Dashboard": "Dashboard",
      "Data de emissão": "Issue date",
      "Data de vencimento": "Due date",
      "Descrição": "Description",
      "Editar": "Edit",
      "Eliminar": "Delete",
      "Empresa de Faturação": "Invoicing company",
      "Empresa seleccionada": "Selected company",
      "Empresas": "Companies",
      "Em breve": "Coming soon",
      "Enviar a factura por e-mail após a criação": "Email the invoice after creation",
      "Enviar as Notificações": "Send notifications",
      "Estado": "Status",
      "Facturas": "Invoices",
      "Facturação": "Invoicing",
      "Filtros": "Filters",
      "Formato de exportação": "Export format",
      "Gira as definições e os fluxos de trabalho da sua empresa.": "Manage your company's settings and workflows.",
      "Gira os produtos e serviços disponíveis para faturação.": "Manage products and services available for invoicing.",
      "Gira as subscrições recorrentes da sua empresa.": "Manage your company's recurring subscriptions.",
      "Gira as empresas associadas aos seus clientes.": "Manage companies associated with your clients.",
      "Idioma": "Language",
      "Imposto": "Tax",
      "Inglês": "English",
      "Logística": "Logistics",
      "Lembrar": "Remind",
      "Mais controlo. Mais Eficiência. Um parceiro para o seu crescimento": "More control. More efficiency. A partner in your growth.",
      "Mantenha seu fluxo de caixa em movimento": "Keep your cash flow moving",
      "Mostrar": "Show",
      "Nome completo": "Full name",
      "Nome do perfil": "Profile name",
      "Nota para o cliente": "Note to client",
      "Notificações": "Notifications",
      "Número da factura": "Invoice number",
      "Opções": "Settings",
      "Opções ou serviços": "Settings or services",
      "Outro serviço": "Other service",
      "Pagamentos": "Payments",
      "Palavra-passe": "Password",
      "Pendente": "Pending",
      "Perfil": "Profile",
      "Perfis de acesso": "Access profiles",
      "Preço unitário": "Unit price",
      "Produtos": "Products",
      "Quantidade": "Quantity",
      "Relatórios": "Reports",
      "Resumo": "Overview",
      "Resumo da faturação": "Invoicing overview",
      "Saúde da colecção": "Collection health",
      "Seleccione um cliente": "Select a client",
      "Seleccionar idioma": "Select language",
      "Subscrições": "Subscriptions",
      "Tema claro": "Light theme",
      "Tema escuro": "Dark theme",
      "Total da factura": "Invoice total",
      "Total de utilizadores": "Total users",
      "Todas as Facturas": "All invoices",
      "Utilizador": "User",
      "Utilizadores": "Users",
      "Utilizadores e permissões": "Users and permissions",
      "Ver utilizador": "View user",
      "Vencido": "Overdue",
      "Visualizar factura": "View invoice",
      "Workflow": "Workflow",
      "A plataforma de contabilidade": "The accounting platform",
      "Uma plataforma de contabilidade": "An accounting platform",
      "moderna, segura e acessível.": "modern, secure, and accessible.",
      "Simplifique a gestão. Potencie o seu negócio.": "Simplify management. Empower your business.",
      "Confiança": "Trust",
      "Tudo num só lugar": "Everything in one place",
      "Recuperar palavra-passe": "Recover password",
      "Entrar": "Sign in",
      "E-mail": "Email",
    },
    fr: {
      "Não existem notificações novas.": "Aucune nouvelle notification.",
      "Terminar sessão": "Se déconnecter",
      "Não foi possível terminar sessão.": "Impossible de se déconnecter.",
      "Ver utilizador": "Voir l'utilisateur",
      "Factura vencida": "Facture en retard",
      "Perfil de Carlos Pacavira": "Profil de Carlos Pacavira",
      "Perfil do utilizador": "Profil utilisateur",
      "Fechar": "Fermer",
      "Crie, acompanhe e gerencie todas as suas facturas num só lugar.": "Créez, suivez et gérez toutes vos factures au même endroit.",
      "Uma visão clara da sua receita, facturas e pagamentos recebidos.": "Une vue claire de vos revenus, factures et paiements reçus.",
      "Uma visão clara da sua receita, facturas e pagamentos recebidos": "Une vue claire de vos revenus, factures et paiements reçus.",
      "Pessoas com acesso": "Personnes ayant accès",
      "Utilizadores activos": "Utilisateurs actifs",
      "Convites pendentes": "Invitations en attente",
      "Última actividade": "Dernière activité",
      "A aguardar aceitação": "En attente d'acceptation",
      "Todos os módulos": "Tous les modules",
      "Facturação e relatórios": "Facturation et rapports",
      "Facturação e clientes": "Facturation et clients",
      "Apenas leitura": "Lecture seule",
      "Criar workflow": "Créer un flux de travail",
      "Comece a automatizar tarefas": "Commencez à automatiser les tâches",
      "Criar o primeiro workflow": "Créer le premier flux de travail",
      "Histórico de execuções": "Historique d'exécution",
      "Tarefas de acompanhamento": "Tâches de suivi",
      "Total faturado": "Total facturé",
      "Pessoas com acesso à empresa": "Personnes ayant accès à l'entreprise",
      "Acesso total à empresa": "Accès complet à l'entreprise",
      "Uma plataforma de contabilidade": "Une plateforme comptable",
      "moderna, segura e acessível.": "moderne, sécurisée et accessible.",
      "Finora . Aplicativo de faturação": "Finora · Application de facturation",
      "Bem-vindo de volta": "Bon retour",
      "Entre com o email associado à sua conta.": "Connectez-vous avec l'adresse e-mail associée à votre compte.",
      "Email": "E-mail",
      "Lembrar-me": "Se souvenir de moi",
      "Esqueceu a palavra-passe": "Mot de passe oublié",
      "Após entrar, as permissões da sua conta determinam o acesso ao portal do cliente ou a à Área administrativa.": "Les autorisations de votre compte déterminent l'accès au portail client ou à l'espace d'administration.",
      "Precisa de ajuda?": "Besoin d'aide ?",
      "Contacte a Finora.": "Contactez Finora.",
      "Acesso seguro . Privacidade . Termos de utilização": "Accès sécurisé · Confidentialité · Conditions d'utilisation",
      "Inovação": "Innovation",
      "Consulte as suas faturas e descarregue os documentos em PDF.": "Consultez vos factures et téléchargez les documents PDF.",
      "Parceria": "Partenariat",
      "Pague com confiança e acompanhe o estado de cada pagamento.": "Payez en toute confiance et suivez chaque paiement.",
      "Crescimento": "Croissance",
      "Acesso protegido & tudo a tempo e hora": "Accès protégé, toujours à temps",
      "Recuperar acesso": "Récupérer l'accès",
      "Esqueceu a palavra-passe?": "Mot de passe oublié ?",
      "Introduza o email associado à sua conta para recuperar o acesso.": "Saisissez l'adresse e-mail associée à votre compte pour récupérer l'accès.",
      "Enviar instruções": "Envoyer les instructions",
      "Por segurança, certifique que o seu email esteja correto antes de enviar as instruções de recuperação.": "Pour votre sécurité, vérifiez l'adresse e-mail avant d'envoyer les instructions de récupération.",
      "Voltar ao login": "Retour à la connexion",
      "Definir nova palavra-passe": "Définir un nouveau mot de passe",
      "Crie uma palavra-passe única, diferente da anterior, para proteger a sua conta.": "Créez un mot de passe unique, différent du précédent, pour protéger votre compte.",
      "Nova palavra-passe": "Nouveau mot de passe",
      "Confirmar palavra-passe": "Confirmer le mot de passe",
      "A palavra-passe deve incluir:": "Votre mot de passe doit contenir :",
      "Pelo menos 8 caracteres": "Au moins 8 caractères",
      "Uma letra maiúscula e uma minúscula": "Une majuscule et une minuscule",
      "Um número e um carácter especial": "Un chiffre et un caractère spécial",
      "Guardar nova palavra-passe": "Enregistrer le nouveau mot de passe",
      "Consulte o seu email": "Consultez votre e-mail",
      "Se o email indicado estiver associado a uma conta, receberá uma ligação para definir uma nova palavra-passe.": "Si cette adresse e-mail est associée à un compte, vous recevrez un lien pour définir un nouveau mot de passe.",
      "Não recebeu instruções?": "Vous n'avez pas reçu les instructions ?",
      "Verifique a pasta de spam e aguarde alguns minutos. Pode voltar atrás para confirmar o email e tentar novamente.": "Vérifiez vos courriers indésirables et patientez quelques minutes. Vous pouvez revenir en arrière pour vérifier l'adresse e-mail et réessayer.",
      "Tentar com outro email": "Essayer avec une autre adresse e-mail",
      "Receita total": "Revenu total",
      "Facturas recentes": "Factures récentes",
      "Ver todas as facturas": "Voir toutes les factures",
      "Ver todas as notificações": "Voir toutes les notifications",
      "Número de Factura": "Numéro de facture",
      "Cliente": "Client",
      "Quantia": "Montant",
      "Acção": "Action",
      "Pago": "Payé",
      "Rascunho": "Brouillon",
      "Exportar": "Exporter",
      "Este mês": "Ce mois-ci",
      "Este Mês": "Ce mois-ci",
      "Todos os valores em Kwanza": "Tous les montants en kwanza",
      "Activos": "Actifs",
      "Activo": "Actif",
      "Gestora": "Gestionnaire",
      "Contabilista": "Comptable",
      "Convite pendente": "Invitation en attente",
      "Função": "Rôle",
      "Acções": "Actions",
      "A mostrar 6 utilizadores": "Affichage de 6 utilisateurs",
      "Os seus workflows": "Vos flux de travail",
      "Workflows criados": "Flux de travail créés",
      "Execuções": "Exécutions",
      "Tarefas abertas": "Tâches ouvertes",
      "AUTOMAÇÕES FINORA": "AUTOMATISATIONS FINORA",
      "Automatize tarefas usando eventos e acções da Finora.": "Automatisez les tâches à l'aide des événements et actions de Finora.",
      "Configure o evento, as condições e as acções de cada regra.": "Configurez l'événement, les conditions et les actions de chaque règle.",
      "Crie um workflow para reagir a facturas ou convites de utilizadores.": "Créez un flux de travail pour réagir aux factures ou aux invitations d'utilisateurs.",
      "A executar automaticamente": "En cours d'exécution automatique",
      "Inclui execuções de teste": "Inclut les exécutions de test",
      "Criadas pelas automações": "Créées par les automatisations",
      "Itens criados pelos workflows.": "Éléments créés par les flux de travail.",
      "Actividade recente e resultados dos testes.": "Activité récente et résultats des tests.",
      "Regras guardadas neste navegador": "Règles enregistrées dans ce navigateur",
      "Eliminar workflow?": "Supprimer le flux de travail ?",
      "Eliminar workflow": "Supprimer le flux de travail",
      "As funções definem as acções disponíveis para cada utilizador.": "Les rôles définissent les actions disponibles pour chaque utilisateur.",
      "Consulta informações e relatórios sem alterar dados.": "Consultez les informations et rapports sans les modifier.",
      "Cria e acompanha facturas, pagamentos e dados de clientes.": "Créez et suivez les factures, paiements et informations clients.",
      "Gere facturação, clientes, produtos e acompanha relatórios.": "Gérez la facturation, les clients, les produits et les rapports.",
      "Preencha os dados para adicionar um utilizador à empresa.": "Renseignez les informations pour ajouter un utilisateur à l'entreprise.",
      "Defina um perfil e os módulos a que terá acesso.": "Définissez un profil et les modules auxquels il peut accéder.",
      "Os dados desta demonstração ficam apenas nesta página.": "Les données de démonstration sont enregistrées uniquement sur cette page.",
      "Os perfis e permissões desta demonstração são guardados apenas nesta página.": "Les profils et autorisations de démonstration sont enregistrés uniquement sur cette page.",
      "Seleccione um utilizador para editar ou eliminar.": "Sélectionnez un utilisateur à modifier ou supprimer.",
      "Seleccione um perfil para editar ou eliminar.": "Sélectionnez un profil à modifier ou supprimer.",
      "Esta acção não pode ser desfeita.": "Cette action est irréversible.",
      "Convite enviado há 2 dias": "Invitation envoyée il y a 2 jours",
      "Enviar notificações de pagamentos": "Envoyer des notifications de paiement",
      "24 facturas aguardando pagamento": "24 factures en attente de paiement",
      "8 facturas vencidas": "8 factures en retard",
      "6 facturas vencidas": "6 factures en retard",
      "6 facturas em atraso totalizam 8,240.00 Kz. Envie uma notificação para ajudar os clientes a manter os pagamentos em ordem.": "6 factures en retard totalisent 8 240,00 Kz. Envoyez un rappel pour aider vos clients à régler leurs paiements.",
      "Adicione os serviços, reveja os valores e crie uma nova factura.": "Ajoutez des services, vérifiez les montants et créez une facture.",
      "da receita arrecadada": "des revenus encaissés",
      "Não vencido": "Non échue",
      "Mês passado": "Le mois dernier",
      "Diário⌄": "Quotidien⌄",
      "Agregado": "Encaissé",
      "Editar factura": "Modifier la facture",
      "ADMINISTRAÇÃO · ST. ANDREWS": "ADMINISTRATION · ST. ANDREWS",
      "Produto / serviço": "Produit / service",
      "Identidade de marca": "Identité de marque",
      "Serviços de faturação": "Services de facturation",
      "Sem imposto · 0%": "Sans taxe · 0 %",
      "Imposto · 7%": "Taxe · 7 %",
      "Imposto · 14%": "Taxe · 14 %",
      "Imposto / desconto": "Taxe / remise",
      "O envio por e-mail depende da configuração do serviço de faturação.": "L'envoi par e-mail dépend de la configuration du service de facturation.",
      "Gerir empresas": "Gérer les entreprises",
      "Consulte indicadores e relatórios da sua faturação.": "Consultez les indicateurs et rapports de facturation.",
      "Consulte e gira os clientes da sua empresa.": "Consultez et gérez les clients de votre entreprise.",
      "Ajuda e suporte": "Aide et assistance",
      "Administrador": "Administrateur",
      "Adicionar linha": "Ajouter une ligne",
      "Acompanhe as expedições, entregas e operações logísticas da sua empresa.": "Suivez les expéditions, livraisons et opérations logistiques de votre entreprise.",
      "Acompanhe os pagamentos recebidos pela sua empresa.": "Suivez les paiements reçus par votre entreprise.",
      "Atrasado": "En retard",
      "Cancelar": "Annuler",
      "Clientes": "Clients",
      "Controle quem tem acesso à sua empresa e o que cada pessoa pode fazer.": "Gérez les accès à votre entreprise et les actions autorisées.",
      "Criar factura": "Créer une facture",
      "Criar perfil": "Créer un profil",
      "Criar utilizador": "Créer un utilisateur",
      "Dashboard": "Tableau de bord",
      "Data de emissão": "Date d'émission",
      "Data de vencimento": "Date d'échéance",
      "Descrição": "Description",
      "Editar": "Modifier",
      "Eliminar": "Supprimer",
      "Empresa de Faturação": "Entreprise de facturation",
      "Empresa seleccionada": "Entreprise sélectionnée",
      "Empresas": "Entreprises",
      "Em breve": "Bientôt",
      "Enviar a factura por e-mail após a criação": "Envoyer la facture par e-mail après sa création",
      "Estado": "Statut",
      "Facturas": "Factures",
      "Facturação": "Facturation",
      "Filtros": "Filtres",
      "Formato de exportação": "Format d'exportation",
      "Gira as definições e os fluxos de trabalho da sua empresa.": "Gérez les paramètres et les flux de travail de votre entreprise.",
      "Gira os produtos e serviços disponíveis para faturação.": "Gérez les produits et services disponibles pour la facturation.",
      "Gira as subscrições recorrentes da sua empresa.": "Gérez les abonnements récurrents de votre entreprise.",
      "Gira as empresas associadas aos seus clientes.": "Gérez les entreprises associées à vos clients.",
      "Idioma": "Langue",
      "Login": "Connexion",
      "Introduza o seu email": "Saisissez votre adresse e-mail",
      "Introduza a sua palavra-passe": "Saisissez votre mot de passe",
      "Mostrar palavra-passe": "Afficher le mot de passe",
      "Mais controlo. Mais Eficiência. Um parceiro para o seu crescimento": "Plus de contrôle. Plus d'efficacité. Un partenaire pour votre croissance.",
      "Dashboard | Finora": "Tableau de bord | Finora",
      "Facturas | Finora": "Factures | Finora",
      "Utilizadores e permissões | Finora": "Utilisateurs et autorisations | Finora",
      "Workflow | Finora": "Flux de travail | Finora",
      "Empresas | Finora": "Entreprises | Finora",
      "Clientes | Finora": "Clients | Finora",
      "Produtos | Finora": "Produits | Finora",
      "Pagamentos | Finora": "Paiements | Finora",
      "Subscrições | Finora": "Abonnements | Finora",
      "Relatórios | Finora": "Rapports | Finora",
      "Logística | Finora": "Logistique | Finora",
      "Opções | Finora": "Options | Finora",
      "Login | Finora": "Connexion | Finora",
      "Recuperar palavra-passe | Finora": "Récupérer le mot de passe | Finora",
      "Definir nova palavra-passe | Finora": "Définir un nouveau mot de passe | Finora",
      "Consulte o seu email | Finora": "Consultez votre e-mail | Finora",
      "Imposto": "Taxe",
      "Logística": "Logistique",
      "Lembrar": "Relancer",
      "Mantenha seu fluxo de caixa em movimento": "Gardez votre trésorerie en mouvement",
      "Mostrar": "Afficher",
      "Nome completo": "Nom complet",
      "Nome do perfil": "Nom du profil",
      "Nota para o cliente": "Note au client",
      "Notificações": "Notifications",
      "Número da factura": "Numéro de facture",
      "Opções": "Options",
      "Opções ou serviços": "Options ou services",
      "Outro serviço": "Autre service",
      "Pagamentos": "Paiements",
      "Palavra-passe": "Mot de passe",
      "Pendente": "En attente",
      "Perfil": "Profil",
      "Perfis de acesso": "Profils d'accès",
      "Preço unitário": "Prix unitaire",
      "Produtos": "Produits",
      "Quantidade": "Quantité",
      "Relatórios": "Rapports",
      "Resumo": "Résumé",
      "Resumo da faturação": "Résumé de la facturation",
      "Saúde da colecção": "État des encaissements",
      "Seleccione um cliente": "Sélectionnez un client",
      "Seleccionar idioma": "Choisir la langue",
      "Subscrições": "Abonnements",
      "Tema claro": "Thème clair",
      "Tema escuro": "Thème sombre",
      "Total da factura": "Total de la facture",
      "Total de utilizadores": "Nombre total d'utilisateurs",
      "Todas as Facturas": "Toutes les factures",
      "Utilizador": "Utilisateur",
      "Utilizadores": "Utilisateurs",
      "Utilizadores e permissões": "Utilisateurs et autorisations",
      "Ver utilizador": "Voir l'utilisateur",
      "Vencido": "En retard",
      "Visualizar factura": "Voir la facture",
      "Workflow": "Flux de travail",
      "Uma plataforma de contabilidade": "Une plateforme comptable",
      "moderna, segura e acessível.": "moderne, sécurisée et accessible.",
      "Simplifique a gestão. Potencie o seu negócio.": "Simplifiez la gestion. Développez votre activité.",
      "Confiança": "Confiance",
      "Tudo num só lugar": "Tout au même endroit",
      "Recuperar palavra-passe": "Récupérer le mot de passe",
      "Entrar": "Se connecter",
      "E-mail": "E-mail",
    },
    "zh-CN": {
      "Não existem notificações novas.": "暂无新通知",
      "Terminar sessão": "退出登录",
      "Não foi possível terminar sessão.": "无法退出登录。",
      "Ver utilizador": "查看用户",
      "Factura vencida": "逾期发票",
      "Perfil de Carlos Pacavira": "Carlos Pacavira 的个人资料",
      "Perfil do utilizador": "用户个人资料",
      "Fechar": "关闭",
      "Crie, acompanhe e gerencie todas as suas facturas num só lugar.": "在一处创建、跟踪和管理所有发票。",
      "Uma visão clara da sua receita, facturas e pagamentos recebidos.": "清晰查看收入、发票和已收款项。",
      "Uma visão clara da sua receita, facturas e pagamentos recebidos": "清晰查看收入、发票和已收款项。",
      "Pessoas com acesso": "有访问权限的人员",
      "Utilizadores activos": "活跃用户",
      "Convites pendentes": "待处理邀请",
      "Última actividade": "最近活动",
      "A aguardar aceitação": "等待接受",
      "Todos os módulos": "所有模块",
      "Facturação e relatórios": "开票和报告",
      "Facturação e clientes": "开票和客户",
      "Apenas leitura": "只读",
      "Criar workflow": "创建工作流",
      "Comece a automatizar tarefas": "开始自动化任务",
      "Criar o primeiro workflow": "创建第一个工作流",
      "Histórico de execuções": "运行历史",
      "Tarefas de acompanhamento": "跟进任务",
      "Total faturado": "开票总额",
      "Pessoas com acesso à empresa": "有公司访问权限的人员",
      "Acesso total à empresa": "公司完整访问权限",
      "Uma plataforma de contabilidade": "会计平台",
      "moderna, segura e acessível.": "现代、安全且易于使用。",
      "Finora . Aplicativo de faturação": "Finora · 开票应用",
      "Bem-vindo de volta": "欢迎回来",
      "Entre com o email associado à sua conta.": "使用与账户关联的电子邮件登录。",
      "Email": "电子邮件",
      "Lembrar-me": "记住我",
      "Esqueceu a palavra-passe": "忘记密码",
      "Após entrar, as permissões da sua conta determinam o acesso ao portal do cliente ou a à Área administrativa.": "您的账户权限决定您可以访问客户门户还是管理区域。",
      "Precisa de ajuda?": "需要帮助？",
      "Contacte a Finora.": "联系 Finora。",
      "Acesso seguro . Privacidade . Termos de utilização": "安全访问 · 隐私 · 使用条款",
      "Inovação": "创新",
      "Consulte as suas faturas e descarregue os documentos em PDF.": "查看发票并下载 PDF 文件。",
      "Parceria": "合作",
      "Pague com confiança e acompanhe o estado de cada pagamento.": "放心付款并跟踪每笔付款状态。",
      "Crescimento": "成长",
      "Acesso protegido & tudo a tempo e hora": "安全访问，准时无忧",
      "Recuperar acesso": "恢复访问",
      "Esqueceu a palavra-passe?": "忘记密码？",
      "Introduza o email associado à sua conta para recuperar o acesso.": "输入与账户关联的电子邮件以恢复访问。",
      "Enviar instruções": "发送说明",
      "Por segurança, certifique que o seu email esteja correto antes de enviar as instruções de recuperação.": "为确保安全，请在发送恢复说明前确认电子邮件地址正确。",
      "Voltar ao login": "返回登录",
      "Definir nova palavra-passe": "设置新密码",
      "Crie uma palavra-passe única, diferente da anterior, para proteger a sua conta.": "创建一个与旧密码不同的唯一密码以保护账户。",
      "Nova palavra-passe": "新密码",
      "Confirmar palavra-passe": "确认密码",
      "A palavra-passe deve incluir:": "密码必须包含：",
      "Pelo menos 8 caracteres": "至少 8 个字符",
      "Uma letra maiúscula e uma minúscula": "一个大写字母和一个小写字母",
      "Um número e um carácter especial": "一个数字和一个特殊字符",
      "Guardar nova palavra-passe": "保存新密码",
      "Consulte o seu email": "查看电子邮件",
      "Se o email indicado estiver associado a uma conta, receberá uma ligação para definir uma nova palavra-passe.": "如果该电子邮件关联到账户，您将收到设置新密码的链接。",
      "Não recebeu instruções?": "没有收到说明？",
      "Verifique a pasta de spam e aguarde alguns minutos. Pode voltar atrás para confirmar o email e tentar novamente.": "请检查垃圾邮件文件夹并稍等几分钟。您可以返回确认电子邮件后重试。",
      "Tentar com outro email": "尝试其他电子邮件",
      "Receita total": "总收入",
      "Facturas recentes": "最近发票",
      "Ver todas as facturas": "查看所有发票",
      "Ver todas as notificações": "查看所有通知",
      "Número de Factura": "发票编号",
      "Cliente": "客户",
      "Quantia": "金额",
      "Acção": "操作",
      "Pago": "已支付",
      "Rascunho": "草稿",
      "Exportar": "导出",
      "Este mês": "本月",
      "Este Mês": "本月",
      "Todos os valores em Kwanza": "所有金额均为宽扎",
      "Activos": "活跃",
      "Activo": "活跃",
      "Gestora": "经理",
      "Contabilista": "会计",
      "Convite pendente": "待处理邀请",
      "Função": "角色",
      "Acções": "操作",
      "A mostrar 6 utilizadores": "显示 6 位用户",
      "Os seus workflows": "您的工作流",
      "Workflows criados": "已创建工作流",
      "Execuções": "运行次数",
      "Tarefas abertas": "待处理任务",
      "AUTOMAÇÕES FINORA": "FINORA 自动化",
      "Automatize tarefas usando eventos e acções da Finora.": "使用 Finora 事件和操作自动执行任务。",
      "Configure o evento, as condições e as acções de cada regra.": "配置每条规则的事件、条件和操作。",
      "Crie um workflow para reagir a facturas ou convites de utilizadores.": "创建工作流以响应发票或用户邀请。",
      "A executar automaticamente": "自动运行",
      "Inclui execuções de teste": "包括测试运行",
      "Criadas pelas automações": "由自动化创建",
      "Itens criados pelos workflows.": "由工作流创建的项目。",
      "Actividade recente e resultados dos testes.": "最近活动和测试结果。",
      "Regras guardadas neste navegador": "规则保存在此浏览器中",
      "Eliminar workflow?": "删除工作流？",
      "Eliminar workflow": "删除工作流",
      "As funções definem as acções disponíveis para cada utilizador.": "角色定义每位用户可执行的操作。",
      "Consulta informações e relatórios sem alterar dados.": "查看信息和报告，但不进行更改。",
      "Cria e acompanha facturas, pagamentos e dados de clientes.": "创建并跟踪发票、付款和客户信息。",
      "Gere facturação, clientes, produtos e acompanha relatórios.": "管理开票、客户、产品和报告。",
      "Preencha os dados para adicionar um utilizador à empresa.": "填写信息以将用户添加到公司。",
      "Defina um perfil e os módulos a que terá acesso.": "设置角色及其可访问的模块。",
      "Os dados desta demonstração ficam apenas nesta página.": "演示数据仅保存在此页面。",
      "Os perfis e permissões desta demonstração são guardados apenas nesta página.": "演示角色和权限仅保存在此页面。",
      "Seleccione um utilizador para editar ou eliminar.": "选择要编辑或删除的用户。",
      "Seleccione um perfil para editar ou eliminar.": "选择要编辑或删除的角色。",
      "Esta acção não pode ser desfeita.": "此操作无法撤销。",
      "Convite enviado há 2 dias": "邀请已发送 2 天",
      "Enviar notificações de pagamentos": "发送付款通知",
      "24 facturas aguardando pagamento": "24 张发票等待付款",
      "8 facturas vencidas": "8 张发票已逾期",
      "6 facturas vencidas": "6 张发票已逾期",
      "6 facturas em atraso totalizam 8,240.00 Kz. Envie uma notificação para ajudar os clientes a manter os pagamentos em ordem.": "6 张逾期发票共计 8,240.00 宽扎。发送提醒以帮助客户及时付款。",
      "Adicione os serviços, reveja os valores e crie uma nova factura.": "添加服务、检查金额并创建新发票。",
      "da receita arrecadada": "已收收入",
      "Não vencido": "未逾期",
      "Mês passado": "上个月",
      "Diário⌄": "每日⌄",
      "Agregado": "已收款",
      "Editar factura": "编辑发票",
      "ADMINISTRAÇÃO · ST. ANDREWS": "管理 · ST. ANDREWS",
      "Produto / serviço": "产品 / 服务",
      "Identidade de marca": "品牌形象",
      "Serviços de faturação": "开票服务",
      "Sem imposto · 0%": "无税 · 0%",
      "Imposto · 7%": "税费 · 7%",
      "Imposto · 14%": "税费 · 14%",
      "Imposto / desconto": "税费 / 折扣",
      "O envio por e-mail depende da configuração do serviço de faturação.": "电子邮件发送取决于开票服务设置。",
      "Gerir empresas": "管理公司",
      "Consulte indicadores e relatórios da sua faturação.": "查看开票指标和报告。",
      "Consulte e gira os clientes da sua empresa.": "查看和管理公司的客户。",
      "Ajuda e suporte": "帮助与支持",
      "Administrador": "管理员",
      "Adicionar linha": "添加行",
      "Acompanhe as expedições, entregas e operações logísticas da sua empresa.": "跟踪公司的货运、交付和物流运营。",
      "Acompanhe os pagamentos recebidos pela sua empresa.": "跟踪公司收到的付款。",
      "Atrasado": "逾期",
      "Cancelar": "取消",
      "Clientes": "客户",
      "Controle quem tem acesso à sua empresa e o que cada pessoa pode fazer.": "管理谁可以访问公司以及每个人可以执行的操作。",
      "Criar factura": "创建发票",
      "Criar perfil": "创建角色",
      "Criar utilizador": "创建用户",
      "Dashboard": "仪表板",
      "Data de emissão": "开票日期",
      "Data de vencimento": "到期日",
      "Descrição": "描述",
      "Editar": "编辑",
      "Eliminar": "删除",
      "Empresa de Faturação": "开票公司",
      "Empresa seleccionada": "已选公司",
      "Empresas": "公司",
      "Em breve": "即将推出",
      "Enviar a factura por e-mail após a criação": "创建后通过电子邮件发送发票",
      "Estado": "状态",
      "Facturas": "发票",
      "Facturação": "开票",
      "Filtros": "筛选",
      "Formato de exportação": "导出格式",
      "Gira as definições e os fluxos de trabalho da sua empresa.": "管理公司的设置和工作流。",
      "Gira os produtos e serviços disponíveis para faturação.": "管理可用于开票的产品和服务。",
      "Gira as subscrições recorrentes da sua empresa.": "管理公司的定期订阅。",
      "Gira as empresas associadas aos seus clientes.": "管理与客户关联的公司。",
      "Idioma": "语言",
      "Login": "登录",
      "Introduza o seu email": "输入电子邮件",
      "Introduza a sua palavra-passe": "输入密码",
      "Mostrar palavra-passe": "显示密码",
      "Mais controlo. Mais Eficiência. Um parceiro para o seu crescimento": "更多掌控，更高效率，助力业务成长。",
      "Dashboard | Finora": "仪表板 | Finora",
      "Facturas | Finora": "发票 | Finora",
      "Utilizadores e permissões | Finora": "用户和权限 | Finora",
      "Workflow | Finora": "工作流 | Finora",
      "Empresas | Finora": "公司 | Finora",
      "Clientes | Finora": "客户 | Finora",
      "Produtos | Finora": "产品 | Finora",
      "Pagamentos | Finora": "付款 | Finora",
      "Subscrições | Finora": "订阅 | Finora",
      "Relatórios | Finora": "报告 | Finora",
      "Logística | Finora": "物流 | Finora",
      "Opções | Finora": "设置 | Finora",
      "Login | Finora": "登录 | Finora",
      "Recuperar palavra-passe | Finora": "找回密码 | Finora",
      "Definir nova palavra-passe | Finora": "设置新密码 | Finora",
      "Consulte o seu email | Finora": "查看电子邮件 | Finora",
      "Imposto": "税费",
      "Logística": "物流",
      "Lembrar": "提醒",
      "Mantenha seu fluxo de caixa em movimento": "保持现金流畅通",
      "Mostrar": "显示",
      "Nome completo": "全名",
      "Nome do perfil": "角色名称",
      "Nota para o cliente": "客户备注",
      "Notificações": "通知",
      "Número da factura": "发票编号",
      "Opções": "设置",
      "Opções ou serviços": "设置或服务",
      "Outro serviço": "其他服务",
      "Pagamentos": "付款",
      "Palavra-passe": "密码",
      "Pendente": "待处理",
      "Perfil": "个人资料",
      "Perfis de acesso": "访问角色",
      "Preço unitário": "单价",
      "Produtos": "产品",
      "Quantidade": "数量",
      "Relatórios": "报告",
      "Resumo": "概览",
      "Resumo da faturação": "开票概览",
      "Saúde da colecção": "收款状况",
      "Seleccione um cliente": "选择客户",
      "Seleccionar idioma": "选择语言",
      "Subscrições": "订阅",
      "Tema claro": "浅色主题",
      "Tema escuro": "深色主题",
      "Total da factura": "发票总额",
      "Total de utilizadores": "用户总数",
      "Todas as Facturas": "所有发票",
      "Utilizador": "用户",
      "Utilizadores": "用户",
      "Utilizadores e permissões": "用户和权限",
      "Ver utilizador": "查看用户",
      "Vencido": "逾期",
      "Visualizar factura": "查看发票",
      "Workflow": "工作流",
      "Uma plataforma de contabilidade": "会计平台",
      "moderna, segura e acessível.": "现代、安全且易于使用。",
      "Simplifique a gestão. Potencie o seu negócio.": "简化管理，助力业务发展。",
      "Confiança": "信任",
      "Tudo num só lugar": "一站式管理",
      "Recuperar palavra-passe": "找回密码",
      "Entrar": "登录",
      "E-mail": "电子邮件",
    },
  };

  const supplementalTranslations = {
    en: {
      "A plataforma de contabilidade": "The accounting platform",
      "Acesso actualmente activo": "Currently active access",
      "Acesso total à empresa, incluindo gestão de utilizadores e permissões.": "Full company access, including user and permission management.",
      "Aguardando pagamento": "Awaiting payment",
      "Como prefere chamar esta aplicação?": "What would you like to call this application?",
      "Consultar e gerir os clientes da sua empresa.": "View and manage your company's clients.",
      "Enviar as Notificações": "Send notifications",
      "Inglês": "English",
      "Faça aqui a sua pesquisa": "Search here",
      "Pesquisar facturas": "Search invoices",
      "Pesquise as facturas": "Search invoices",
      "Pesquisar na tabela de facturas": "Search invoices in the table",
      "Pesquisar utilizadores": "Search users",
      "Pesquisar na lista de utilizadores": "Search users in the list",
      "Pesquisar clientes": "Search clients",
      "Pesquisar por nome, e-mail ou cliente": "Search by name, email, or client",
      "Este atalho só pode abrir a conta actualmente autenticada.": "This shortcut can only open the currently signed-in account.",
      "Não foi possível encontrar o utilizador actualmente autenticado.": "Could not find the currently signed-in user.",
      "Toda a receita": "All revenue",
      "Faturação": "Invoicing",
      "Editor visual": "Visual editor",
      "Pronto para criar": "Ready to build",
      "Elementos": "Elements",
      "Seleccione um elemento para o adicionar.": "Select an element to add it.",
      "Ferramenta de selecção": "Selection tool",
      "Comece pelo evento inicial": "Start with a start event",
      "Escolha um elemento na paleta para o colocar na grelha.": "Choose an element from the palette to place it on the grid.",
      "Testar workflow": "Test workflow",
      "Os testes de ligação validam a estrutura visual do diagrama. A execução de automações depende dos eventos e acções configurados.": "Connection tests validate the diagram's visual structure. Automation runs depend on the configured events and actions.",
      "Atalhos do teclado": "Keyboard shortcuts",
      "Ferramenta mão": "Hand tool",
      "Ferramenta ligação": "Connect tool",
      "Ferramenta espaço": "Space tool",
      "Eliminar elemento seleccionado": "Delete selected element",
      "Aumentar / reduzir zoom": "Zoom in / out",
      "Cancelar ferramenta": "Cancel tool",
      "Activar ferramenta de espaço": "Activate space tool",
      "Activar ferramenta mão": "Activate hand tool",
      "Activar ferramenta laço": "Activate lasso tool",
      "Activar ferramenta de ligação global": "Activate global connect tool",
      "Eventos": "Events",
      "Actividades": "Activities",
      "Gateways": "Gateways",
      "Dados": "Data",
      "Participantes": "Participants",
      "Ferramentas": "Tools",
      "Evento de início": "Start event",
      "Evento intermédio / limite": "Intermediate / boundary event",
      "Evento de fim": "End event",
      "Gateway": "Gateway",
      "Tarefa": "Task",
      "Sub-processo expandido": "Expanded subprocess",
      "Sub-processo": "Subprocess",
      "Referência de objecto de dados": "Data object reference",
      "Referência de arquivo de dados": "Data store reference",
      "Pool / participante": "Pool / participant",
      "Grupo": "Group",
      "Tarefa de utilizador": "User task",
      "Tarefa de serviço": "Service task",
      "Tarefa de regra de negócio": "Business rule task",
      "Tarefa de script": "Script task",
      "Gateway exclusivo": "Exclusive gateway",
      "Gateway paralelo": "Parallel gateway",
      "Gateway baseado em eventos": "Event-based gateway",
      "Evento inicial de mensagem": "Message start event",
      "Evento inicial de temporizador": "Timer start event",
      "Evento inicial condicional": "Conditional start event",
      "Evento inicial de sinal": "Signal start event",
      "Evento intermédio de captura de mensagem": "Message intermediate catch event",
      "Evento intermédio de envio de mensagem": "Message intermediate throw event",
      "Evento intermédio de captura de temporizador": "Timer intermediate catch event",
      "Evento intermédio de captura condicional": "Conditional intermediate catch event",
      "Evento intermédio de captura de ligação": "Link intermediate catch event",
      "Evento intermédio de envio de ligação": "Link intermediate throw event",
      "Evento limite de mensagem": "Message boundary event",
      "Evento limite de erro": "Error boundary event",
      "Evento limite de cancelamento": "Cancel boundary event",
      "Evento limite de sinal": "Signal boundary event",
      "Evento limite de compensação": "Compensation boundary event",
      "Evento de fim de terminação": "Terminate end event",
      "Gateway OCR": "OCR gateway",
      "Nome do workflow": "Workflow name",
      "Voltar": "Back",
      "Guardar workflow": "Save workflow",
      "Abrir workflow": "Open workflow",
      "Abrir workflow JSON": "Open workflow JSON",
      "Adicionar tarefa": "Add task",
      "Descarregar workflow": "Download workflow",
      "Descarregar workflow JSON": "Download workflow JSON",
      "Descarregar imagem": "Download image",
      "Descarregar imagem SVG": "Download SVG image",
      "Aumentar zoom": "Zoom in",
      "Reduzir zoom": "Zoom out",
      "Repor vista": "Reset view",
      "Zoom e reposição": "Zoom and reset",
      "Abrir e adicionar": "Open and add",
      "Exportar workflow": "Export workflow",
      "Controlos do canvas": "Canvas controls",
      "Ferramentas do canvas": "Canvas tools",
      "Editor visual do workflow": "Workflow visual editor",
      "Grelha de criação do workflow": "Workflow creation grid",
      "Testar elemento": "Test element",
      "Testar ligação do elemento": "Test element connection",
      "Ligar a outro elemento": "Connect to another element",
      "Remover elemento": "Remove element",
      "Ligação testada": "Connection tested",
      "Elemento do workflow": "Workflow element",
      "Elemento": "Element",
      "Ferramenta de espaço": "Space tool",
      "Ferramenta de ligação global": "Global connect tool",
      "Ferramenta laço": "Lasso tool",
      "Seleccione o elemento de destino": "Select the target element",
      "Seleccione outro elemento para criar a ligação.": "Select another element to create a connection.",
      "Esta ligação já existe.": "This connection already exists.",
      "Ligação criada": "Connection created",
      "Ligação criada entre os elementos.": "Connection created between the elements.",
      "Este elemento ainda não está ligado a outro elemento.": "This element is not connected to another element yet.",
      "Ligação do elemento validada.": "Element connection validated.",
      "Workflow guardado": "Workflow saved",
      "Workflow guardado.": "Workflow saved.",
      "Workflow testado": "Workflow tested",
      "Diagrama aberto": "Diagram opened",
      "Diagrama aberto. Guarde para o adicionar aos workflows.": "Diagram opened. Save it to add it to your workflows.",
      "O ficheiro não contém um diagrama de workflow válido.": "The file does not contain a valid workflow diagram.",
      "O diagrama contém elementos inválidos.": "The diagram contains invalid elements.",
      "O diagrama contém ligações inválidas.": "The diagram contains invalid connections.",
      "O ficheiro JSON não é válido.": "The JSON file is invalid.",
      "Não foi possível encontrar o workflow seleccionado.": "The selected workflow could not be found.",
      "Indique um nome para o workflow.": "Enter a workflow name.",
      "Adicione pelo menos um elemento à grelha.": "Add at least one element to the grid.",
      "Elemento sem ligação": "Element has no connection",
      "Ligação do elemento validada": "Element connection validated",
      "Em execução": "Running",
      "Executado": "Run",
      "Facturas vencidas": "Overdue invoices",
      "Factura criada": "Invoice created",
      "Factura vencida": "Overdue invoice",
      "Factura paga": "Paid invoice",
      "Utilizador convidado": "User invited",
      "Activo": "Active",
      "Inactivo": "Inactive",
      "Sem descrição.": "No description.",
      "Quando": "When",
      "Se": "If",
      "Então": "Then",
      "Sem condição adicional": "No additional condition",
      "Valor igual ou superior a {value} Kz": "Amount equal to or greater than {value} Kz",
      "Estado: {value}": "Status: {value}",
      "Função: {value}": "Role: {value}",
      "Condição personalizada": "Custom condition",
      "Criar notificação no aplicativo": "Create an in-app notification",
      "Criar tarefa de acompanhamento": "Create a follow-up task",
      "As tarefas criadas pelos workflows aparecerão aqui.": "Tasks created by workflows will appear here.",
      "Ainda não existem execuções. Teste um workflow para começar.": "There are no runs yet. Test a workflow to get started.",
      "Concluída": "Completed",
      "Teste concluído: {result}.": "Test completed: {result}.",
      "Teste: {result}": "Test: {result}",
      "Workflow activado.": "Workflow activated.",
      "Workflow pausado.": "Workflow paused.",
      "Workflow eliminado.": "Workflow deleted.",
      "Ainda não existem utilizadores.": "There are no users yet.",
      "Ainda não existem perfis.": "There are no profiles yet.",
      "Use pelo menos 8 caracteres. A palavra-passe não será guardada nesta demonstração.": "Use at least 8 characters. The password will not be stored in this demo.",
      "Função e permissões": "Role and permissions",
      "Gerir funções": "Manage roles",
      "Novo": "New",
      "Acesso": "Access",
      "Eliminar registo?": "Delete record?",
      "Atribuir utilizadores a": "Assign users to",
      "Novo cliente": "New client",
      "Total de clientes": "Total clients",
      "Clientes registados": "Registered clients",
      "Clientes activos": "Active clients",
      "Clientes disponíveis": "Available clients",
      "Clientes inactivos": "Inactive clients",
      "Clientes suspensos ou inactivos": "Suspended or inactive clients",
      "Clientes empresariais": "Business clients",
      "Lista de clientes": "Client list",
      "Gestão e consulta de clientes": "Client management and lookup",
      "Inactivos": "Inactive",
      "ACÇÕES": "ACTIONS",
      "Mostrando 0 clientes": "Showing 0 clients",
      "Anterior": "Previous",
      "Próximo": "Next",
      "Preencha os dados de identificação e contacto.": "Complete the identification and contact details.",
      "Nome / Designação social *": "Name / Legal business name *",
      "NIF *": "Tax ID *",
      "Tipo de cliente *": "Client type *",
      "Particular": "Individual",
      "Empresa": "Company",
      "Endereço electrónico": "Email address",
      "Número telefónico": "Phone number",
      "Município / Cidade": "Municipality / City",
      "Endereço": "Address",
      "Guardar cliente": "Save client",
      "AGT | Finora": "AGT | Finora",
      "Acompanhe o estado das comunicações e obrigações fiscais da sua empresa junto da AGT.": "Track your company's communications and tax obligations with the AGT.",
      "Tendência de receita": "Revenue trend",
      "Receita diária em comparação com o mês passado": "Daily revenue compared with last month",
      "vs. mês passado": "vs. last month",
      "Coletado": "Collected",
      "118 facturas pagas": "118 invoices paid",
      "Mostrando {visible} de {total} facturas": "Showing {visible} of {total} invoices",
      "A mostrar {visible} de {total} utilizadores": "Showing {visible} of {total} users",
      "Mostrando {count} clientes": "Showing {count} clients",
      "Página {page} de {total}": "Page {page} of {total}",
      "Pagina {page} of {total}": "Page {page} of {total}",
      "{count} execução": "{count} run",
      "{count} execuções": "{count} runs",
      "Convite enviado há {days} dias": "Invitation sent {days} days ago",
      "Mais opções para {invoiceNumber}": "More options for {invoiceNumber}",
      "Seleccionar {invoiceNumber}": "Select {invoiceNumber}",
      "Editar perfil {name}": "Edit {name} profile",
      "Eliminar perfil?": "Delete profile?",
      "Eliminar utilizador?": "Delete user?",
      "Guardar alterações": "Save changes",
      "Actualizar os dados e a função deste utilizador.": "Update this user's details and role.",
      "Criar utilizador": "Create user",
      "Criar perfil": "Create profile",
      "Editar utilizador": "Edit user",
      "Editar perfil": "Edit profile",
      "Mostrar": "Show",
      "Ocultar": "Hide",
      "Verifique o endereço de email.": "Check the email address.",
      "E-mail": "Email",
      "CSV": "CSV",
      "Excel (.xls)": "Excel (.xls)",
      "Licenças": "Licences",
      "Moeda": "Currency",
      "Kz — Kwanza": "Kz — Kwanza",
      "USD — Dólar": "USD — US dollar",
      "EUR — Euro": "EUR — Euro",
      "Produtos e serviços": "Products and services",
      "Qtd.": "Qty.",
      "Preço ·": "Price ·",
      "Produto ou serviço": "Product or service",
      "Consultoria contabilística": "Accounting consultancy",
      "Desconto ·": "Discount ·",
      "Subtotal": "Subtotal",
      "Valores em": "Amounts in",
      "@ 2026 Finora . Make Labs": "© 2026 Finora · Make Labs",
      "Recuperação de acesso": "Account recovery",
      "A ligação, caso seja enviada, deve ser utilizada apenas pelo titular da conta. Não a partilhe.": "If a link is sent, it must only be used by the account holder. Do not share it.",
      "Depois de guardar, volte ao login e entre com a nova palavra-passe. As permissões da conta não serão alteradas.": "After saving, return to sign in with your new password. Your account permissions will not change.",
      "Faturação | Finora": "Invoicing | Finora",
      "Criar workflow | Finora": "Create workflow | Finora"
    },
    fr: {
      "A plataforma de contabilidade": "La plateforme comptable",
      "Acesso actualmente activo": "Accès actuellement actif",
      "Acesso total à empresa, incluindo gestão de utilizadores e permissões.": "Accès complet à l'entreprise, y compris la gestion des utilisateurs et des autorisations.",
      "Aguardando pagamento": "En attente de paiement",
      "Como prefere chamar esta aplicação?": "Comment souhaitez-vous appeler cette application ?",
      "Consultar e gerir os clientes da sua empresa.": "Consultez et gérez les clients de votre entreprise.",
      "Enviar as Notificações": "Envoyer les notifications",
      "Inglês": "Anglais",
      "Faça aqui a sua pesquisa": "Rechercher ici",
      "Pesquisar facturas": "Rechercher des factures",
      "Pesquise as facturas": "Rechercher des factures",
      "Pesquisar na tabela de facturas": "Rechercher dans les factures",
      "Pesquisar utilizadores": "Rechercher des utilisateurs",
      "Pesquisar na lista de utilizadores": "Rechercher dans la liste des utilisateurs",
      "Pesquisar clientes": "Rechercher des clients",
      "Pesquisar por nome, e-mail ou cliente": "Rechercher par nom, e-mail ou client",
      "Este atalho só pode abrir a conta actualmente autenticada.": "Ce raccourci ne peut ouvrir que le compte actuellement connecté.",
      "Não foi possível encontrar o utilizador actualmente autenticado.": "Impossible de trouver l'utilisateur actuellement connecté.",
      "Toda a receita": "Tous les revenus",
      "Faturação": "Facturation",
      "Editor visual": "Éditeur visuel",
      "Pronto para criar": "Prêt à créer",
      "Elementos": "Éléments",
      "Seleccione um elemento para o adicionar.": "Sélectionnez un élément pour l'ajouter.",
      "Ferramenta de selecção": "Outil de sélection",
      "Comece pelo evento inicial": "Commencez par un événement de début",
      "Escolha um elemento na paleta para o colocar na grelha.": "Choisissez un élément dans la palette pour le placer sur la grille.",
      "Testar workflow": "Tester le flux de travail",
      "Os testes de ligação validam a estrutura visual do diagrama. A execução de automações depende dos eventos e acções configurados.": "Les tests de connexion valident la structure visuelle du diagramme. L'exécution des automatisations dépend des événements et actions configurés.",
      "Atalhos do teclado": "Raccourcis clavier",
      "Ferramenta mão": "Outil main",
      "Ferramenta ligação": "Outil de connexion",
      "Ferramenta espaço": "Outil espace",
      "Eliminar elemento seleccionado": "Supprimer l'élément sélectionné",
      "Aumentar / reduzir zoom": "Zoom avant / arrière",
      "Cancelar ferramenta": "Annuler l'outil",
      "Activar ferramenta de espaço": "Activer l'outil espace",
      "Activar ferramenta mão": "Activer l'outil main",
      "Activar ferramenta laço": "Activer l'outil lasso",
      "Activar ferramenta de ligação global": "Activer l'outil de connexion globale",
      "Eventos": "Événements",
      "Actividades": "Activités",
      "Gateways": "Passerelles",
      "Dados": "Données",
      "Participantes": "Participants",
      "Ferramentas": "Outils",
      "Evento de início": "Événement de début",
      "Evento intermédio / limite": "Événement intermédiaire / de frontière",
      "Evento de fim": "Événement de fin",
      "Gateway": "Passerelle",
      "Tarefa": "Tâche",
      "Sub-processo expandido": "Sous-processus développé",
      "Sub-processo": "Sous-processus",
      "Referência de objecto de dados": "Référence d'objet de données",
      "Referência de arquivo de dados": "Référence de magasin de données",
      "Pool / participante": "Pool / participant",
      "Grupo": "Groupe",
      "Tarefa de utilizador": "Tâche utilisateur",
      "Tarefa de serviço": "Tâche de service",
      "Tarefa de regra de negócio": "Tâche de règle métier",
      "Tarefa de script": "Tâche de script",
      "Gateway exclusivo": "Passerelle exclusive",
      "Gateway paralelo": "Passerelle parallèle",
      "Gateway baseado em eventos": "Passerelle événementielle",
      "Evento inicial de mensagem": "Événement de début de message",
      "Evento inicial de temporizador": "Événement de début temporisé",
      "Evento inicial condicional": "Événement de début conditionnel",
      "Evento inicial de sinal": "Événement de début de signal",
      "Evento intermédio de captura de mensagem": "Événement intermédiaire de réception de message",
      "Evento intermédio de envio de mensagem": "Événement intermédiaire d'envoi de message",
      "Evento intermédio de captura de temporizador": "Événement intermédiaire de réception temporisée",
      "Evento intermédio de captura condicional": "Événement intermédiaire de réception conditionnelle",
      "Evento intermédio de captura de ligação": "Événement intermédiaire de réception de lien",
      "Evento intermédio de envio de ligação": "Événement intermédiaire d'envoi de lien",
      "Evento limite de mensagem": "Événement frontière de message",
      "Evento limite de erro": "Événement frontière d'erreur",
      "Evento limite de cancelamento": "Événement frontière d'annulation",
      "Evento limite de sinal": "Événement frontière de signal",
      "Evento limite de compensação": "Événement frontière de compensation",
      "Evento de fim de terminação": "Événement de fin par terminaison",
      "Gateway OCR": "Passerelle OCR",
      "Nome do workflow": "Nom du flux de travail",
      "Voltar": "Retour",
      "Guardar workflow": "Enregistrer le flux de travail",
      "Abrir workflow": "Ouvrir le flux de travail",
      "Abrir workflow JSON": "Ouvrir un flux de travail JSON",
      "Adicionar tarefa": "Ajouter une tâche",
      "Descarregar workflow": "Télécharger le flux de travail",
      "Descarregar workflow JSON": "Télécharger le flux de travail JSON",
      "Descarregar imagem": "Télécharger l'image",
      "Descarregar imagem SVG": "Télécharger l'image SVG",
      "Aumentar zoom": "Zoom avant",
      "Reduzir zoom": "Zoom arrière",
      "Repor vista": "Réinitialiser la vue",
      "Zoom e reposição": "Zoom et réinitialisation",
      "Abrir e adicionar": "Ouvrir et ajouter",
      "Exportar workflow": "Exporter le flux de travail",
      "Controlos do canvas": "Commandes du canevas",
      "Ferramentas do canvas": "Outils du canevas",
      "Editor visual do workflow": "Éditeur visuel du flux de travail",
      "Grelha de criação do workflow": "Grille de création du flux de travail",
      "Testar elemento": "Tester l'élément",
      "Testar ligação do elemento": "Tester la connexion de l'élément",
      "Ligar a outro elemento": "Connecter à un autre élément",
      "Remover elemento": "Supprimer l'élément",
      "Ligação testada": "Connexion testée",
      "Elemento do workflow": "Élément du flux de travail",
      "Elemento": "Élément",
      "Ferramenta de espaço": "Outil espace",
      "Ferramenta de ligação global": "Outil de connexion globale",
      "Ferramenta laço": "Outil lasso",
      "Seleccione o elemento de destino": "Sélectionnez l'élément cible",
      "Seleccione outro elemento para criar a ligação.": "Sélectionnez un autre élément pour créer la connexion.",
      "Esta ligação já existe.": "Cette connexion existe déjà.",
      "Ligação criada": "Connexion créée",
      "Ligação criada entre os elementos.": "Connexion créée entre les éléments.",
      "Este elemento ainda não está ligado a outro elemento.": "Cet élément n'est pas encore connecté à un autre élément.",
      "Ligação do elemento validada.": "Connexion de l'élément validée.",
      "Workflow guardado": "Flux de travail enregistré",
      "Workflow guardado.": "Flux de travail enregistré.",
      "Workflow testado": "Flux de travail testé",
      "Diagrama aberto": "Diagramme ouvert",
      "Diagrama aberto. Guarde para o adicionar aos workflows.": "Diagramme ouvert. Enregistrez-le pour l'ajouter à vos flux de travail.",
      "O ficheiro não contém um diagrama de workflow válido.": "Le fichier ne contient pas de diagramme de flux de travail valide.",
      "O diagrama contém elementos inválidos.": "Le diagramme contient des éléments non valides.",
      "O diagrama contém ligações inválidas.": "Le diagramme contient des connexions non valides.",
      "O ficheiro JSON não é válido.": "Le fichier JSON n'est pas valide.",
      "Não foi possível encontrar o workflow seleccionado.": "Impossible de trouver le flux de travail sélectionné.",
      "Indique um nome para o workflow.": "Saisissez un nom pour le flux de travail.",
      "Adicione pelo menos um elemento à grelha.": "Ajoutez au moins un élément à la grille.",
      "Elemento sem ligação": "Élément non connecté",
      "Ligação do elemento validada": "Connexion de l'élément validée",
      "Factura criada": "Facture créée",
      "Factura vencida": "Facture en retard",
      "Factura paga": "Facture payée",
      "Utilizador convidado": "Utilisateur invité",
      "Activo": "Actif",
      "Inactivo": "Inactif",
      "Sem descrição.": "Aucune description.",
      "Quando": "Quand",
      "Se": "Si",
      "Então": "Alors",
      "Sem condição adicional": "Aucune condition supplémentaire",
      "Valor igual ou superior a {value} Kz": "Montant supérieur ou égal à {value} Kz",
      "Estado: {value}": "Statut : {value}",
      "Função: {value}": "Rôle : {value}",
      "Condição personalizada": "Condition personnalisée",
      "Criar notificação no aplicativo": "Créer une notification dans l'application",
      "Criar tarefa de acompanhamento": "Créer une tâche de suivi",
      "As tarefas criadas pelos workflows aparecerão aqui.": "Les tâches créées par les flux de travail apparaîtront ici.",
      "Ainda não existem execuções. Teste um workflow para começar.": "Aucune exécution pour le moment. Testez un flux de travail pour commencer.",
      "Concluída": "Terminée",
      "Teste concluído: {result}.": "Test terminé : {result}.",
      "Teste: {result}": "Test : {result}",
      "Workflow activado.": "Flux de travail activé.",
      "Workflow pausado.": "Flux de travail suspendu.",
      "Workflow eliminado.": "Flux de travail supprimé.",
      "Ainda não existem utilizadores.": "Aucun utilisateur pour le moment.",
      "Ainda não existem perfis.": "Aucun profil pour le moment.",
      "Use pelo menos 8 caracteres. A palavra-passe não será guardada nesta demonstração.": "Utilisez au moins 8 caractères. Le mot de passe ne sera pas enregistré dans cette démonstration.",
      "Função e permissões": "Rôle et autorisations",
      "Gerir funções": "Gérer les rôles",
      "Novo": "Nouveau",
      "Acesso": "Accès",
      "Eliminar registo?": "Supprimer cet enregistrement ?",
      "Atribuir utilizadores a": "Attribuer des utilisateurs à",
      "Novo cliente": "Nouveau client",
      "Total de clientes": "Nombre total de clients",
      "Clientes registados": "Clients enregistrés",
      "Clientes activos": "Clients actifs",
      "Clientes disponíveis": "Clients disponibles",
      "Clientes inactivos": "Clients inactifs",
      "Clientes suspensos ou inactivos": "Clients suspendus ou inactifs",
      "Clientes empresariais": "Clients professionnels",
      "Lista de clientes": "Liste des clients",
      "Gestão e consulta de clientes": "Gestion et consultation des clients",
      "Inactivos": "Inactifs",
      "ACÇÕES": "ACTIONS",
      "Mostrando 0 clientes": "Affichage de 0 client",
      "Anterior": "Précédent",
      "Próximo": "Suivant",
      "Preencha os dados de identificação e contacto.": "Renseignez les informations d'identification et de contact.",
      "Nome / Designação social *": "Nom / raison sociale *",
      "NIF *": "NIF *",
      "Tipo de cliente *": "Type de client *",
      "Particular": "Particulier",
      "Empresa": "Entreprise",
      "Endereço electrónico": "Adresse e-mail",
      "Número telefónico": "Numéro de téléphone",
      "Município / Cidade": "Commune / ville",
      "Endereço": "Adresse",
      "Guardar cliente": "Enregistrer le client",
      "Acompanhe o estado das comunicações e obrigações fiscais da sua empresa junto da AGT.": "Suivez les communications et obligations fiscales de votre entreprise auprès de l'AGT.",
      "Tendência de receita": "Évolution des revenus",
      "Receita diária em comparação com o mês passado": "Revenus quotidiens par rapport au mois dernier",
      "vs. mês passado": "par rapport au mois dernier",
      "Coletado": "Encaissé",
      "118 facturas pagas": "118 factures payées",
      "Mostrando {visible} de {total} facturas": "Affichage de {visible} sur {total} factures",
      "A mostrar {visible} de {total} utilizadores": "Affichage de {visible} sur {total} utilisateurs",
      "Mostrando {count} clientes": "Affichage de {count} clients",
      "Página {page} de {total}": "Page {page} sur {total}",
      "Pagina {page} of {total}": "Page {page} sur {total}",
      "{count} execução": "{count} exécution",
      "{count} execuções": "{count} exécutions",
      "Convite enviado há {days} dias": "Invitation envoyée il y a {days} jours",
      "Mais opções para {invoiceNumber}": "Plus d'options pour {invoiceNumber}",
      "Seleccionar {invoiceNumber}": "Sélectionner {invoiceNumber}",
      "Editar perfil {name}": "Modifier le profil {name}",
      "Eliminar perfil?": "Supprimer le profil ?",
      "Eliminar utilizador?": "Supprimer l'utilisateur ?",
      "Guardar alterações": "Enregistrer les modifications",
      "Actualizar os dados e a função deste utilizador.": "Mettez à jour les informations et le rôle de cet utilisateur.",
      "Criar utilizador": "Créer un utilisateur",
      "Criar perfil": "Créer un profil",
      "Editar utilizador": "Modifier l'utilisateur",
      "Editar perfil": "Modifier le profil",
      "Mostrar": "Afficher",
      "Ocultar": "Masquer",
      "CSV": "CSV",
      "Excel (.xls)": "Excel (.xls)",
      "Licenças": "Licences",
      "Moeda": "Devise",
      "Kz — Kwanza": "Kz — kwanza",
      "USD — Dólar": "USD — dollar américain",
      "EUR — Euro": "EUR — euro",
      "Produtos e serviços": "Produits et services",
      "Qtd.": "Qté",
      "Preço ·": "Prix ·",
      "Produto ou serviço": "Produit ou service",
      "Consultoria contabilística": "Conseil comptable",
      "Desconto ·": "Remise ·",
      "Subtotal": "Sous-total",
      "Valores em": "Montants en",
      "@ 2026 Finora . Make Labs": "© 2026 Finora · Make Labs",
      "Recuperação de acesso": "Récupération du compte",
      "A ligação, caso seja enviada, deve ser utilizada apenas pelo titular da conta. Não a partilhe.": "Si un lien est envoyé, seul le titulaire du compte doit l'utiliser. Ne le partagez pas.",
      "Depois de guardar, volte ao login e entre com a nova palavra-passe. As permissões da conta não serão alteradas.": "Après l'enregistrement, reconnectez-vous avec votre nouveau mot de passe. Les autorisations du compte ne seront pas modifiées.",
      "Faturação | Finora": "Facturation | Finora",
      "Criar workflow | Finora": "Créer un flux de travail | Finora"
    },
    "zh-CN": {
      "A plataforma de contabilidade": "会计平台",
      "Acesso actualmente activo": "当前有效访问",
      "Acesso total à empresa, incluindo gestão de utilizadores e permissões.": "拥有公司的完整访问权限，包括用户和权限管理。",
      "Aguardando pagamento": "等待付款",
      "Como prefere chamar esta aplicação?": "您希望如何命名此应用？",
      "Consultar e gerir os clientes da sua empresa.": "查看和管理公司的客户。",
      "Enviar as Notificações": "发送通知",
      "Inglês": "英语",
      "Faça aqui a sua pesquisa": "在此搜索",
      "Pesquisar facturas": "搜索发票",
      "Pesquise as facturas": "搜索发票",
      "Pesquisar na tabela de facturas": "在发票表中搜索",
      "Pesquisar utilizadores": "搜索用户",
      "Pesquisar na lista de utilizadores": "在用户列表中搜索",
      "Pesquisar clientes": "搜索客户",
      "Pesquisar por nome, e-mail ou cliente": "按姓名、电子邮件或客户搜索",
      "Este atalho só pode abrir a conta actualmente autenticada.": "此快捷方式只能打开当前登录的账户。",
      "Não foi possível encontrar o utilizador actualmente autenticado.": "无法找到当前登录的用户。",
      "Toda a receita": "全部收入",
      "Faturação": "开票",
      "Editor visual": "可视化编辑器",
      "Pronto para criar": "准备创建",
      "Elementos": "元素",
      "Seleccione um elemento para o adicionar.": "选择一个元素以将其添加到画布。",
      "Ferramenta de selecção": "选择工具",
      "Comece pelo evento inicial": "从开始事件着手",
      "Escolha um elemento na paleta para o colocar na grelha.": "从工具栏中选择一个元素并将其放置到网格上。",
      "Testar workflow": "测试工作流",
      "Os testes de ligação validam a estrutura visual do diagrama. A execução de automações depende dos eventos e acções configurados.": "连接测试会验证图表结构。自动化运行取决于配置的事件和操作。",
      "Atalhos do teclado": "键盘快捷键",
      "Ferramenta mão": "手形工具",
      "Ferramenta ligação": "连接工具",
      "Ferramenta espaço": "空白区域工具",
      "Eliminar elemento seleccionado": "删除所选元素",
      "Aumentar / reduzir zoom": "放大 / 缩小",
      "Cancelar ferramenta": "取消工具",
      "Activar ferramenta de espaço": "启用空白区域工具",
      "Activar ferramenta mão": "启用手形工具",
      "Activar ferramenta laço": "启用套索工具",
      "Activar ferramenta de ligação global": "启用全局连接工具",
      "Eventos": "事件",
      "Actividades": "活动",
      "Gateways": "网关",
      "Dados": "数据",
      "Participantes": "参与者",
      "Ferramentas": "工具",
      "Evento de início": "开始事件",
      "Evento intermédio / limite": "中间 / 边界事件",
      "Evento de fim": "结束事件",
      "Gateway": "网关",
      "Tarefa": "任务",
      "Sub-processo expandido": "展开的子流程",
      "Sub-processo": "子流程",
      "Referência de objecto de dados": "数据对象引用",
      "Referência de arquivo de dados": "数据存储引用",
      "Pool / participante": "池 / 参与者",
      "Grupo": "组",
      "Tarefa de utilizador": "用户任务",
      "Tarefa de serviço": "服务任务",
      "Tarefa de regra de negócio": "业务规则任务",
      "Tarefa de script": "脚本任务",
      "Gateway exclusivo": "排他网关",
      "Gateway paralelo": "并行网关",
      "Gateway baseado em eventos": "事件网关",
      "Evento inicial de mensagem": "消息开始事件",
      "Evento inicial de temporizador": "定时器开始事件",
      "Evento inicial condicional": "条件开始事件",
      "Evento inicial de sinal": "信号开始事件",
      "Evento intermédio de captura de mensagem": "消息中间捕获事件",
      "Evento intermédio de envio de mensagem": "消息中间抛出事件",
      "Evento intermédio de captura de temporizador": "定时器中间捕获事件",
      "Evento intermédio de captura condicional": "条件中间捕获事件",
      "Evento intermédio de captura de ligação": "链接中间捕获事件",
      "Evento intermédio de envio de ligação": "链接中间抛出事件",
      "Evento limite de mensagem": "消息边界事件",
      "Evento limite de erro": "错误边界事件",
      "Evento limite de cancelamento": "取消边界事件",
      "Evento limite de sinal": "信号边界事件",
      "Evento limite de compensação": "补偿边界事件",
      "Evento de fim de terminação": "终止结束事件",
      "Gateway OCR": "OCR 网关",
      "Nome do workflow": "工作流名称",
      "Voltar": "返回",
      "Guardar workflow": "保存工作流",
      "Abrir workflow": "打开工作流",
      "Abrir workflow JSON": "打开工作流 JSON",
      "Adicionar tarefa": "添加任务",
      "Descarregar workflow": "下载工作流",
      "Descarregar workflow JSON": "下载工作流 JSON",
      "Descarregar imagem": "下载图像",
      "Descarregar imagem SVG": "下载 SVG 图像",
      "Aumentar zoom": "放大",
      "Reduzir zoom": "缩小",
      "Repor vista": "重置视图",
      "Zoom e reposição": "缩放和重置",
      "Abrir e adicionar": "打开和添加",
      "Exportar workflow": "导出工作流",
      "Controlos do canvas": "画布控件",
      "Ferramentas do canvas": "画布工具",
      "Editor visual do workflow": "工作流可视化编辑器",
      "Grelha de criação do workflow": "工作流创建网格",
      "Testar elemento": "测试元素",
      "Testar ligação do elemento": "测试元素连接",
      "Ligar a outro elemento": "连接到另一个元素",
      "Remover elemento": "移除元素",
      "Ligação testada": "连接已测试",
      "Elemento do workflow": "工作流元素",
      "Elemento": "元素",
      "Ferramenta de espaço": "空白区域工具",
      "Ferramenta de ligação global": "全局连接工具",
      "Ferramenta laço": "套索工具",
      "Seleccione o elemento de destino": "选择目标元素",
      "Seleccione outro elemento para criar a ligação.": "选择另一个元素以创建连接。",
      "Esta ligação já existe.": "此连接已存在。",
      "Ligação criada": "连接已创建",
      "Ligação criada entre os elementos.": "已在元素之间创建连接。",
      "Este elemento ainda não está ligado a outro elemento.": "此元素尚未连接到其他元素。",
      "Ligação do elemento validada.": "元素连接已验证。",
      "Workflow guardado": "工作流已保存",
      "Workflow guardado.": "工作流已保存。",
      "Workflow testado": "工作流已测试",
      "Diagrama aberto": "图表已打开",
      "Diagrama aberto. Guarde para o adicionar aos workflows.": "图表已打开。保存后即可将其添加到工作流。",
      "O ficheiro não contém um diagrama de workflow válido.": "文件中没有有效的工作流图表。",
      "O diagrama contém elementos inválidos.": "图表包含无效元素。",
      "O diagrama contém ligações inválidas.": "图表包含无效连接。",
      "O ficheiro JSON não é válido.": "JSON 文件无效。",
      "Não foi possível encontrar o workflow seleccionado.": "找不到所选工作流。",
      "Indique um nome para o workflow.": "输入工作流名称。",
      "Adicione pelo menos um elemento à grelha.": "至少向网格添加一个元素。",
      "Elemento sem ligação": "元素未连接",
      "Ligação do elemento validada": "元素连接已验证",
      "Factura criada": "发票已创建",
      "Factura vencida": "发票已逾期",
      "Factura paga": "发票已付款",
      "Utilizador convidado": "已邀请用户",
      "Activo": "启用",
      "Inactivo": "停用",
      "Sem descrição.": "暂无描述。",
      "Quando": "当",
      "Se": "如果",
      "Então": "则",
      "Sem condição adicional": "无其他条件",
      "Valor igual ou superior a {value} Kz": "金额大于或等于 {value} Kz",
      "Estado: {value}": "状态：{value}",
      "Função: {value}": "角色：{value}",
      "Condição personalizada": "自定义条件",
      "Criar notificação no aplicativo": "创建应用内通知",
      "Criar tarefa de acompanhamento": "创建跟进任务",
      "As tarefas criadas pelos workflows aparecerão aqui.": "工作流创建的任务将显示在这里。",
      "Ainda não existem execuções. Teste um workflow para começar.": "暂无运行记录。请测试工作流以开始。",
      "Concluída": "已完成",
      "Teste concluído: {result}.": "测试完成：{result}。",
      "Teste: {result}": "测试：{result}",
      "Workflow activado.": "工作流已启用。",
      "Workflow pausado.": "工作流已暂停。",
      "Workflow eliminado.": "工作流已删除。",
      "Ainda não existem utilizadores.": "暂无用户。",
      "Ainda não existem perfis.": "暂无角色。",
      "Use pelo menos 8 caracteres. A palavra-passe não será guardada nesta demonstração.": "请至少使用 8 个字符。此演示不会保存密码。",
      "Função e permissões": "角色和权限",
      "Gerir funções": "管理角色",
      "Novo": "新建",
      "Acesso": "访问权限",
      "Eliminar registo?": "删除记录？",
      "Atribuir utilizadores a": "将用户分配给",
      "Novo cliente": "新建客户",
      "Total de clientes": "客户总数",
      "Clientes registados": "已注册客户",
      "Clientes activos": "活跃客户",
      "Clientes disponíveis": "可用客户",
      "Clientes inactivos": "非活跃客户",
      "Clientes suspensos ou inactivos": "已暂停或非活跃客户",
      "Clientes empresariais": "企业客户",
      "Lista de clientes": "客户列表",
      "Gestão e consulta de clientes": "客户管理和查询",
      "Inactivos": "非活跃",
      "ACÇÕES": "操作",
      "Mostrando 0 clientes": "显示 0 位客户",
      "Anterior": "上一页",
      "Próximo": "下一页",
      "Preencha os dados de identificação e contacto.": "填写身份和联系信息。",
      "Nome / Designação social *": "姓名 / 公司名称 *",
      "NIF *": "税号 *",
      "Tipo de cliente *": "客户类型 *",
      "Particular": "个人",
      "Empresa": "公司",
      "Endereço electrónico": "电子邮件地址",
      "Número telefónico": "电话号码",
      "Município / Cidade": "市镇 / 城市",
      "Endereço": "地址",
      "Guardar cliente": "保存客户",
      "Acompanhe o estado das comunicações e obrigações fiscais da sua empresa junto da AGT.": "跟踪公司与 AGT 的通信和纳税义务状态。",
      "Tendência de receita": "收入趋势",
      "Receita diária em comparação com o mês passado": "每日收入与上月对比",
      "vs. mês passado": "与上月相比",
      "Coletado": "已收款",
      "118 facturas pagas": "118 张已付款发票",
      "Mostrando {visible} de {total} facturas": "显示 {total} 张发票中的 {visible} 张",
      "A mostrar {visible} de {total} utilizadores": "显示 {total} 位用户中的 {visible} 位",
      "Mostrando {count} clientes": "显示 {count} 位客户",
      "Página {page} de {total}": "第 {page} 页，共 {total} 页",
      "Pagina {page} of {total}": "第 {page} 页，共 {total} 页",
      "{count} execução": "{count} 次运行",
      "{count} execuções": "{count} 次运行",
      "Convite enviado há {days} dias": "邀请已发送 {days} 天",
      "Mais opções para {invoiceNumber}": "更多关于 {invoiceNumber} 的选项",
      "Seleccionar {invoiceNumber}": "选择 {invoiceNumber}",
      "Editar perfil {name}": "编辑 {name} 角色",
      "Eliminar perfil?": "删除角色？",
      "Eliminar utilizador?": "删除用户？",
      "Guardar alterações": "保存更改",
      "Actualizar os dados e a função deste utilizador.": "更新此用户的信息和角色。",
      "Criar utilizador": "创建用户",
      "Criar perfil": "创建角色",
      "Editar utilizador": "编辑用户",
      "Editar perfil": "编辑角色",
      "Mostrar": "显示",
      "Ocultar": "隐藏",
      "CSV": "CSV",
      "Excel (.xls)": "Excel (.xls)",
      "Licenças": "许可证",
      "Moeda": "货币",
      "Kz — Kwanza": "Kz — 宽扎",
      "USD — Dólar": "USD — 美元",
      "EUR — Euro": "EUR — 欧元",
      "Produtos e serviços": "产品和服务",
      "Qtd.": "数量",
      "Preço ·": "价格 ·",
      "Produto ou serviço": "产品或服务",
      "Consultoria contabilística": "会计咨询",
      "Desconto ·": "折扣 ·",
      "Subtotal": "小计",
      "Valores em": "金额单位",
      "@ 2026 Finora . Make Labs": "© 2026 Finora · Make Labs",
      "Recuperação de acesso": "账户恢复",
      "A ligação, caso seja enviada, deve ser utilizada apenas pelo titular da conta. Não a partilhe.": "如果收到链接，仅限账户持有人使用。请勿分享。",
      "Depois de guardar, volte ao login e entre com a nova palavra-passe. As permissões da conta não serão alteradas.": "保存后，请返回登录并使用新密码。账户权限不会更改。",
      "Faturação | Finora": "开票 | Finora",
      "Criar workflow | Finora": "创建工作流 | Finora"
    }
  };
  Object.assign(translations.en, supplementalTranslations.en);
  Object.assign(translations.fr, supplementalTranslations.fr);
  Object.assign(translations["zh-CN"], supplementalTranslations["zh-CN"]);

  const departmentTranslations = {
    en: {
      "Acompanhamento": "Tracking",
      "Acompanhamento de preparação e envio de encomendas.": "Tracking order preparation and dispatch.",
      "Acompanhamento de tarefas contabilísticas em curso.": "Tracking ongoing accounting tasks.",
      "Acompanhe indicadores de colaboradores, ausências e processos da equipa.": "Track employee, absence, and team process metrics.",
      "Acompanhe o fluxo de produtos, níveis de stock e operações de entrega num único espaço.": "Monitor product flow, stock levels, and delivery operations in one place.",
      "Acompanhe os níveis de stock, movimentos de armazém e preparação de pedidos.": "Monitor stock levels, warehouse movements, and order preparation.",
      "Actividades de RH abertas": "Open HR activities",
      "Analise os fluxos de stock, pedidos e desempenho das entregas.": "Analyse stock flows, orders, and delivery performance.",
      "Análises logísticas": "Logistics analysis",
      "Artigos monitorizados": "Items monitored",
      "Associação de comprovativos aos lançamentos.": "Attach supporting documents to accounting entries.",
      "Ausências planeadas": "Planned absences",
      "Balancete": "Trial balance",
      "Balanço": "Balance sheet",
      "Balanço, demonstração de resultados e mapas de apoio.": "Balance sheet, income statement, and supporting reports.",
      "Calendário de fecho": "Closing calendar",
      "Calendário do exercício": "Financial year calendar",
      "Colaboradores": "Employees",
      "Colaboradores activos": "Active employees",
      "Colaboradores e pedidos": "Employees and requests",
      "Conferência de movimentos bancários e saldos.": "Reconcile bank transactions and balances.",
      "Conferência de movimentos e saldos por conta.": "Reconcile transactions and balances by account.",
      "Consulta de existências, localizações e movimentos.": "View stock, locations, and movements.",
      "Consulta de saldos e movimentos por conta.": "View account balances and transactions.",
      "Consulta e registo de movimentos por data e conta.": "View and record transactions by date and account.",
      "Consulte os principais mapas contabilísticos e acompanhe a evolução do exercício.": "View key accounting reports and track the financial year's progress.",
      "Consulte perfis profissionais e acompanhe pedidos e ausências da equipa.": "View employee profiles and track team requests and absences.",
      "Contabilidade": "Accounting",
      "Administração": "Administration",
      "Administração, escolher departamento": "Administration, choose department",
      "Faturação, escolher departamento": "Invoicing, choose department",
      "Contabilidade, escolher departamento": "Accounting, choose department",
      "Logística, escolher departamento": "Logistics, choose department",
      "RH, escolher departamento": "HR, choose department",
      "Contas reconciliadas": "Reconciled accounts",
      "Dados demonstrativos": "Sample data",
      "Datas importantes e etapas do fecho financeiro.": "Important dates and financial closing milestones.",
      "Definição de responsáveis por conta e processo.": "Assign owners to accounts and processes.",
      "Demonstração de resultados": "Income statement",
      "Departamento actual": "Current department",
      "Desempenho de entregas": "Delivery performance",
      "Desenvolvimento": "Development",
      "Distribuição de colaboradores por função e equipa.": "Employee distribution by role and team.",
      "Distribuídas por responsável": "Assigned by owner",
      "Diário contabilístico": "Accounting journal",
      "Documentação": "Documentation",
      "Documentos de suporte": "Supporting documents",
      "Documentos e informação profissional associada.": "Professional documents and related information.",
      "Documentos por rever": "Documents to review",
      "Em curso neste período": "In progress this period",
      "Em todos os armazéns": "Across all warehouses",
      "Entradas, saídas e transferências por período.": "Stock receipts, issues, and transfers by period.",
      "Entradas, transferências e reposição de produtos.": "Receipts, transfers, and product replenishment.",
      "Entregas do período": "Deliveries this period",
      "Entregas e relatórios": "Deliveries and reports",
      "Equipa": "Team",
      "Equipa contabilística": "Accounting team",
      "Equipa de Contabilidade": "Accounting team",
      "Equipa de Logística": "Logistics team",
      "Equipa logística": "Logistics team",
      "Equipas e locais de operação atribuídos.": "Assigned teams and operating locations.",
      "Escalas do período": "Schedules for this period",
      "Escolher departamento": "Choose department",
      "Estado das entregas e resumo da actividade logística.": "Delivery status and logistics activity summary.",
      "Estado de pedidos": "Order status",
      "Estado dos processos de selecção em curso.": "Status of ongoing recruitment processes.",
      "Estrutura inicial dos relatórios para apoiar a consulta e análise financeira.": "Initial report structure for financial review and analysis.",
      "Estrutura inicial dos relatórios para apoiar a gestão das operações.": "Initial report structure to support operations management.",
      "Estrutura inicial para consultar os principais indicadores de recursos humanos.": "Initial structure for reviewing key human resources indicators.",
      "Estrutura inicial para organizar as ferramentas do departamento. Este menu permanece integrado no painel principal da Finora.": "An initial structure for organising department tools. This menu remains integrated into Finora's main dashboard.",
      "Estrutura inicial para organizar as ferramentas do departamento. O painel mantém o menu principal comum da Finora.": "An initial structure for organising department tools. The dashboard keeps Finora's shared main menu.",
      "Etapas de acolhimento de novos colaboradores.": "Onboarding steps for new employees.",
      "Exercício actual": "Current financial year",
      "Exercício em curso": "Financial year in progress",
      "Existências, localizações e movimentos por armazém.": "Stock, locations, and movements by warehouse.",
      "Fechos a acompanhar": "Closings to track",
      "Ferramentas de RH": "HR tools",
      "Ferramentas de lançamento": "Accounting tools",
      "Ferramentas de operação": "Operations tools",
      "Formação, objectivos e evolução profissional.": "Training, objectives, and career development.",
      "Fornecimentos": "Supply",
      "Férias e ausências": "Leave and absences",
      "Gestão da equipa": "Team management",
      "Indicadores da equipa": "Team indicators",
      "Indicadores disponíveis": "Available indicators",
      "Integração": "Onboarding",
      "Integrações planeadas": "Planned onboardings",
      "Itens em stock": "Items in stock",
      "Itens pendentes de validação": "Items pending validation",
      "Lançamentos": "Entries",
      "Lançamentos e diário": "Entries and journal",
      "Lançamentos e reconciliação": "Entries and reconciliation",
      "Leitura de proveitos, custos e resultados.": "Review income, costs, and results.",
      "Mapas de RH": "HR reports",
      "Mapas disponíveis": "Available reports",
      "Mapas e análises": "Reports and analysis",
      "Mapas logísticos": "Logistics reports",
      "Menu de Contabilidade": "Accounting menu",
      "Menu de Logística": "Logistics menu",
      "Menu de RH": "HR menu",
      "Menu principal": "Main menu",
      "Menu principal Finora": "Finora main menu",
      "Movimentos de stock": "Stock movements",
      "Movimentos por validar": "Movements to validate",
      "Movimentos recentes": "Recent movements",
      "Necessitam de revisão": "Require review",
      "No período actual": "In the current period",
      "Novos colaboradores": "New employees",
      "Operadores activos": "Active operators",
      "Operações e stock": "Operations and stock",
      "Operações por concluir": "Operations to complete",
      "Organize actividades de recrutamento, integração e desenvolvimento profissional.": "Organise recruitment, onboarding, and professional development activities.",
      "Organize responsabilidades operacionais e acompanhe as tarefas da equipa.": "Organise operational responsibilities and track team tasks.",
      "Organize responsabilidades, tarefas e acompanhamento das actividades contabilísticas.": "Organise responsibilities, tasks, and accounting activity tracking.",
      "Painel conceptual": "Concept dashboard",
      "Pedidos e expedição": "Orders and dispatch",
      "Pedidos e movimentos": "Orders and movements",
      "Pedidos em análise": "Requests under review",
      "Pedidos em preparação": "Orders being prepared",
      "Pedidos pendentes": "Pending requests",
      "Pedidos, aprovação e calendário de ausências.": "Requests, approvals, and the absence calendar.",
      "Pedidos, aprovações e calendário de ausências.": "Requests, approvals, and the absence calendar.",
      "Perfis, equipas e informação profissional.": "Profiles, teams, and professional information.",
      "Perfis, funções e equipas da organização.": "Organisation profiles, roles, and teams.",
      "Período actual": "Current period",
      "Período contabilístico": "Accounting period",
      "Planeamento de horários e actividades em curso.": "Schedule planning and ongoing activities.",
      "Por acompanhar": "To follow up",
      "Por acompanhar pela equipa": "To follow up by the team",
      "Preparação, separação e envio de encomendas.": "Order preparation, picking, and dispatch.",
      "Processos": "Processes",
      "Processos da equipa": "Team processes",
      "Processos de recrutamento": "Recruitment processes",
      "Processos de selecção e indicadores de equipa.": "Recruitment processes and team indicators.",
      "Processos e equipa": "Processes and team",
      "Processos em curso": "Ongoing processes",
      "Produtos monitorizados": "Products monitored",
      "Página conceptual": "Concept page",
      "Quadro de pessoal": "Staff roster",
      "Reconciliação": "Reconciliation",
      "Reconciliação bancária": "Bank reconciliation",
      "Reconciliações": "Reconciliations",
      "Recrutamento": "Recruitment",
      "Recrutamento e relatórios": "Recruitment and reports",
      "Recursos Humanos": "Human Resources",
      "Registe movimentos e acompanhe a correspondência entre contas, documentos e extractos.": "Record transactions and reconcile accounts, documents, and statements.",
      "Registo e consulta de movimentos contabilísticos.": "Record and view accounting transactions.",
      "Registos da organização": "Organisation records",
      "Registos demonstrativos": "Sample records",
      "Registos do período": "Records for this period",
      "Registos neste mês": "Records this month",
      "Relatórios conceptuais": "Sample reports",
      "Relatórios de RH": "HR reports",
      "Relatórios financeiros": "Financial reports",
      "Relatórios logísticos": "Logistics reports",
      "Responsabilidades": "Responsibilities",
      "Responsáveis": "Owners",
      "Responsáveis de armazém": "Warehouse managers",
      "Resumo da posição financeira por período.": "Summary of financial position by period.",
      "Resumo da preparação e expedição de encomendas.": "Summary of order preparation and dispatch.",
      "Resumo de ausências e períodos planeados.": "Summary of absences and planned periods.",
      "Resumo de tarefas pendentes e concluídas.": "Summary of pending and completed tasks.",
      "Stock e armazéns": "Stock and warehouses",
      "Tarefas activas": "Active tasks",
      "Tarefas e prazos": "Tasks and deadlines",
      "Tarefas em curso": "Tasks in progress",
      "Turnos e tarefas": "Shifts and tasks",
      "Turnos planeados": "Planned shifts",
      "Uma visão centralizada da actividade contabilística, reconciliações e obrigações financeiras.": "A central view of accounting activity, reconciliations, and financial obligations.",
      "Uma visão geral de colaboradores, processos internos e actividades da equipa.": "An overview of employees, internal processes, and team activities.",
      "Vagas em acompanhamento": "Vacancies being tracked",
      "Vagas, candidatos e etapas de selecção.": "Vacancies, candidates, and recruitment stages.",
      "Volume e estado de entregas realizadas.": "Volume and status of completed deliveries.",
      "Área conceptual para acompanhar as actividades e etapas do ciclo profissional.": "A conceptual area for tracking activities and stages in the employee lifecycle.",
      "Área conceptual para acompanhar os recursos e as operações logísticas.": "A conceptual area for tracking logistics resources and operations.",
      "Área conceptual para coordenar tarefas, turnos e responsabilidades logísticas.": "A conceptual area for coordinating logistics tasks, shifts, and responsibilities.",
      "Área conceptual para distribuir tarefas e acompanhar os períodos de fecho.": "A conceptual area for assigning tasks and tracking closing periods.",
      "Área conceptual para diário, reconciliação bancária e controlo de movimentos.": "A conceptual area for journals, bank reconciliation, and transaction control.",
      "Área conceptual para organizar dados profissionais, férias e ausências.": "A conceptual area for organising employee data, leave, and absences.",
      "Área de trabalho": "Workspace",
      "Última actualização": "Last updated",
      "Último fecho": "Last close",
      "RH": "HR",
      "Hoje": "Today",
      "Operações": "Operations",
      "Pesquisar nesta página": "Search this page",
      "Nenhum resultado encontrado.": "No results found.",
      "Controlo do utilizador": "User control",
      "Dados do utilizador": "User details",
      "Perfil e permissões da conta autenticada.": "Profile and permissions for the signed-in account.",
      "Permissões de acesso": "Access permissions",
      "Permissões atribuídas à conta autenticada.": "Permissions assigned to the signed-in account.",
      "A sua conta não tem permissões de acesso atribuídas.": "No access permissions are assigned to your account.",
      "Só pode abrir a conta actualmente autenticada.": "You can only open the currently signed-in account.",
      "ID do utilizador": "User ID",
      "Finora - início": "Finora - home",
      "Indicadores contabilísticos": "Accounting indicators",
      "Resumo de lançamentos": "Entries summary",
      "Resumo de relatórios": "Reports summary",
      "Resumo da equipa": "Team summary",
      "Indicadores de logística": "Logistics indicators",
      "Resumo de operações": "Operations summary",
      "Indicadores de recursos humanos": "Human resources indicators",
      "Resumo de colaboradores": "Employee summary",
      "Resumo de processos": "Processes summary",
      "Contabilidade | Finora": "Accounting | Finora",
      "Lançamentos | Contabilidade | Finora": "Entries | Accounting | Finora",
      "Relatórios | Contabilidade | Finora": "Reports | Accounting | Finora",
      "Equipa | Contabilidade | Finora": "Team | Accounting | Finora",
      "Logística | Finora": "Logistics | Finora",
      "Operações | Logística | Finora": "Operations | Logistics | Finora",
      "Relatórios | Logística | Finora": "Reports | Logistics | Finora",
      "Equipa | Logística | Finora": "Team | Logistics | Finora",
      "RH | Finora": "HR | Finora",
      "Colaboradores | RH | Finora": "Employees | HR | Finora",
      "Relatórios | RH | Finora": "Reports | HR | Finora",
      "Processos | RH | Finora": "Processes | HR | Finora"
    },
    fr: {
      "Acompanhamento": "Suivi",
      "Acompanhamento de preparação e envio de encomendas.": "Suivi de la préparation et de l'expédition des commandes.",
      "Acompanhamento de tarefas contabilísticas em curso.": "Suivi des tâches comptables en cours.",
      "Acompanhe indicadores de colaboradores, ausências e processos da equipa.": "Suivez les indicateurs des employés, des absences et des processus d'équipe.",
      "Acompanhe o fluxo de produtos, níveis de stock e operações de entrega num único espaço.": "Suivez les flux de produits, les niveaux de stock et les livraisons dans un seul espace.",
      "Acompanhe os níveis de stock, movimentos de armazém e preparação de pedidos.": "Suivez les niveaux de stock, les mouvements d'entrepôt et la préparation des commandes.",
      "Actividades de RH abertas": "Activités RH en cours",
      "Analise os fluxos de stock, pedidos e desempenho das entregas.": "Analysez les flux de stock, les commandes et les performances de livraison.",
      "Análises logísticas": "Analyses logistiques",
      "Artigos monitorizados": "Articles suivis",
      "Associação de comprovativos aos lançamentos.": "Associez les justificatifs aux écritures comptables.",
      "Ausências planeadas": "Absences planifiées",
      "Balancete": "Balance de vérification",
      "Balanço": "Bilan",
      "Balanço, demonstração de resultados e mapas de apoio.": "Bilan, compte de résultat et rapports complémentaires.",
      "Calendário de fecho": "Calendrier de clôture",
      "Calendário do exercício": "Calendrier de l'exercice",
      "Colaboradores": "Employés",
      "Colaboradores activos": "Employés actifs",
      "Colaboradores e pedidos": "Employés et demandes",
      "Conferência de movimentos bancários e saldos.": "Rapprochez les mouvements bancaires et les soldes.",
      "Conferência de movimentos e saldos por conta.": "Rapprochez les mouvements et les soldes par compte.",
      "Consulta de existências, localizações e movimentos.": "Consultez les stocks, les emplacements et les mouvements.",
      "Consulta de saldos e movimentos por conta.": "Consultez les soldes et les mouvements par compte.",
      "Consulta e registo de movimentos por data e conta.": "Consultez et saisissez les mouvements par date et par compte.",
      "Consulte os principais mapas contabilísticos e acompanhe a evolução do exercício.": "Consultez les principaux états comptables et suivez l'évolution de l'exercice.",
      "Consulte perfis profissionais e acompanhe pedidos e ausências da equipa.": "Consultez les profils professionnels et suivez les demandes et absences de l'équipe.",
      "Contabilidade": "Comptabilité",
      "Administração": "Administration",
      "Administração, escolher departamento": "Administration, choisir le département",
      "Faturação, escolher departamento": "Facturation, choisir le département",
      "Contabilidade, escolher departamento": "Comptabilité, choisir le département",
      "Logística, escolher departamento": "Logistique, choisir le département",
      "RH, escolher departamento": "RH, choisir le département",
      "Contas reconciliadas": "Comptes rapprochés",
      "Dados demonstrativos": "Données de démonstration",
      "Datas importantes e etapas do fecho financeiro.": "Dates importantes et étapes de clôture financière.",
      "Definição de responsáveis por conta e processo.": "Désignez les responsables des comptes et des processus.",
      "Demonstração de resultados": "Compte de résultat",
      "Departamento actual": "Département actuel",
      "Desempenho de entregas": "Performances des livraisons",
      "Desenvolvimento": "Développement",
      "Distribuição de colaboradores por função e equipa.": "Répartition des employés par fonction et par équipe.",
      "Distribuídas por responsável": "Réparties par responsable",
      "Diário contabilístico": "Journal comptable",
      "Documentação": "Documentation",
      "Documentos de suporte": "Pièces justificatives",
      "Documentos e informação profissional associada.": "Documents et informations professionnelles associés.",
      "Documentos por rever": "Documents à vérifier",
      "Em curso neste período": "En cours sur cette période",
      "Em todos os armazéns": "Dans tous les entrepôts",
      "Entradas, saídas e transferências por período.": "Entrées, sorties et transferts par période.",
      "Entradas, transferências e reposição de produtos.": "Réceptions, transferts et réapprovisionnement des produits.",
      "Entregas do período": "Livraisons de la période",
      "Entregas e relatórios": "Livraisons et rapports",
      "Equipa": "Équipe",
      "Equipa contabilística": "Équipe comptable",
      "Equipa de Contabilidade": "Équipe comptable",
      "Equipa de Logística": "Équipe logistique",
      "Equipa logística": "Équipe logistique",
      "Equipas e locais de operação atribuídos.": "Équipes et sites opérationnels attribués.",
      "Escalas do período": "Plannings de la période",
      "Escolher departamento": "Choisir un département",
      "Estado das entregas e resumo da actividade logística.": "État des livraisons et résumé de l'activité logistique.",
      "Estado de pedidos": "État des commandes",
      "Estado dos processos de selecção em curso.": "État des processus de recrutement en cours.",
      "Estrutura inicial dos relatórios para apoiar a consulta e análise financeira.": "Structure initiale des rapports pour faciliter la consultation et l'analyse financières.",
      "Estrutura inicial dos relatórios para apoiar a gestão das operações.": "Structure initiale des rapports pour faciliter la gestion des opérations.",
      "Estrutura inicial para consultar os principais indicadores de recursos humanos.": "Structure initiale pour consulter les principaux indicateurs des ressources humaines.",
      "Estrutura inicial para organizar as ferramentas do departamento. Este menu permanece integrado no painel principal da Finora.": "Structure initiale pour organiser les outils du département. Ce menu reste intégré au tableau de bord principal de Finora.",
      "Estrutura inicial para organizar as ferramentas do departamento. O painel mantém o menu principal comum da Finora.": "Structure initiale pour organiser les outils du département. Le tableau de bord conserve le menu principal commun de Finora.",
      "Etapas de acolhimento de novos colaboradores.": "Étapes d'intégration des nouveaux employés.",
      "Exercício actual": "Exercice en cours",
      "Exercício em curso": "Exercice en cours",
      "Existências, localizações e movimentos por armazém.": "Stocks, emplacements et mouvements par entrepôt.",
      "Fechos a acompanhar": "Clôtures à suivre",
      "Ferramentas de RH": "Outils RH",
      "Ferramentas de lançamento": "Outils de comptabilisation",
      "Ferramentas de operação": "Outils opérationnels",
      "Formação, objectivos e evolução profissional.": "Formation, objectifs et évolution professionnelle.",
      "Fornecimentos": "Approvisionnements",
      "Férias e ausências": "Congés et absences",
      "Gestão da equipa": "Gestion de l'équipe",
      "Indicadores da equipa": "Indicateurs de l'équipe",
      "Indicadores disponíveis": "Indicateurs disponibles",
      "Integração": "Intégration",
      "Integrações planeadas": "Intégrations planifiées",
      "Itens em stock": "Articles en stock",
      "Itens pendentes de validação": "Éléments en attente de validation",
      "Lançamentos": "Écritures",
      "Lançamentos e diário": "Écritures et journal",
      "Lançamentos e reconciliação": "Écritures et rapprochement",
      "Leitura de proveitos, custos e resultados.": "Analyse des produits, des charges et des résultats.",
      "Mapas de RH": "Rapports RH",
      "Mapas disponíveis": "Rapports disponibles",
      "Mapas e análises": "Rapports et analyses",
      "Mapas logísticos": "Rapports logistiques",
      "Menu de Contabilidade": "Menu Comptabilité",
      "Menu de Logística": "Menu Logistique",
      "Menu de RH": "Menu RH",
      "Menu principal": "Menu principal",
      "Menu principal Finora": "Menu principal Finora",
      "Movimentos de stock": "Mouvements de stock",
      "Movimentos por validar": "Mouvements à valider",
      "Movimentos recentes": "Mouvements récents",
      "Necessitam de revisão": "À vérifier",
      "No período actual": "Sur la période actuelle",
      "Novos colaboradores": "Nouveaux employés",
      "Operadores activos": "Opérateurs actifs",
      "Operações e stock": "Opérations et stock",
      "Operações por concluir": "Opérations à terminer",
      "Organize actividades de recrutamento, integração e desenvolvimento profissional.": "Organisez les activités de recrutement, d'intégration et de développement professionnel.",
      "Organize responsabilidades operacionais e acompanhe as tarefas da equipa.": "Organisez les responsabilités opérationnelles et suivez les tâches de l'équipe.",
      "Organize responsabilidades, tarefas e acompanhamento das actividades contabilísticas.": "Organisez les responsabilités et les tâches, et suivez les activités comptables.",
      "Painel conceptual": "Tableau de bord conceptuel",
      "Pedidos e expedição": "Commandes et expédition",
      "Pedidos e movimentos": "Commandes et mouvements",
      "Pedidos em análise": "Demandes en cours d'analyse",
      "Pedidos em preparação": "Commandes en préparation",
      "Pedidos pendentes": "Demandes en attente",
      "Pedidos, aprovação e calendário de ausências.": "Demandes, approbations et calendrier des absences.",
      "Pedidos, aprovações e calendário de ausências.": "Demandes, approbations et calendrier des absences.",
      "Perfis, equipas e informação profissional.": "Profils, équipes et informations professionnelles.",
      "Perfis, funções e equipas da organização.": "Profils, fonctions et équipes de l'organisation.",
      "Período actual": "Période actuelle",
      "Período contabilístico": "Période comptable",
      "Planeamento de horários e actividades em curso.": "Planification des horaires et activités en cours.",
      "Por acompanhar": "À suivre",
      "Por acompanhar pela equipa": "À suivre par l'équipe",
      "Preparação, separação e envio de encomendas.": "Préparation, prélèvement et expédition des commandes.",
      "Processos": "Processus",
      "Processos da equipa": "Processus de l'équipe",
      "Processos de recrutamento": "Processus de recrutement",
      "Processos de selecção e indicadores de equipa.": "Processus de sélection et indicateurs de l'équipe.",
      "Processos e equipa": "Processus et équipe",
      "Processos em curso": "Processus en cours",
      "Produtos monitorizados": "Produits suivis",
      "Página conceptual": "Page conceptuelle",
      "Quadro de pessoal": "Effectifs",
      "Reconciliação": "Rapprochement",
      "Reconciliação bancária": "Rapprochement bancaire",
      "Reconciliações": "Rapprochements",
      "Recrutamento": "Recrutement",
      "Recrutamento e relatórios": "Recrutement et rapports",
      "Recursos Humanos": "Ressources humaines",
      "Registe movimentos e acompanhe a correspondência entre contas, documentos e extractos.": "Enregistrez les mouvements et rapprochez les comptes, les documents et les relevés.",
      "Registo e consulta de movimentos contabilísticos.": "Saisie et consultation des mouvements comptables.",
      "Registos da organização": "Dossiers de l'organisation",
      "Registos demonstrativos": "Dossiers de démonstration",
      "Registos do período": "Dossiers de la période",
      "Registos neste mês": "Dossiers ce mois-ci",
      "Relatórios conceptuais": "Rapports conceptuels",
      "Relatórios de RH": "Rapports RH",
      "Relatórios financeiros": "Rapports financiers",
      "Relatórios logísticos": "Rapports logistiques",
      "Responsabilidades": "Responsabilités",
      "Responsáveis": "Responsables",
      "Responsáveis de armazém": "Responsables d'entrepôt",
      "Resumo da posição financeira por período.": "Résumé de la situation financière par période.",
      "Resumo da preparação e expedição de encomendas.": "Résumé de la préparation et de l'expédition des commandes.",
      "Resumo de ausências e períodos planeados.": "Résumé des absences et des périodes planifiées.",
      "Resumo de tarefas pendentes e concluídas.": "Résumé des tâches en attente et terminées.",
      "Stock e armazéns": "Stock et entrepôts",
      "Tarefas activas": "Tâches actives",
      "Tarefas e prazos": "Tâches et échéances",
      "Tarefas em curso": "Tâches en cours",
      "Turnos e tarefas": "Horaires et tâches",
      "Turnos planeados": "Horaires planifiés",
      "Uma visão centralizada da actividade contabilística, reconciliações e obrigações financeiras.": "Une vue centralisée des activités comptables, des rapprochements et des obligations financières.",
      "Uma visão geral de colaboradores, processos internos e actividades da equipa.": "Une vue d'ensemble des employés, des processus internes et des activités de l'équipe.",
      "Vagas em acompanhamento": "Postes à suivre",
      "Vagas, candidatos e etapas de selecção.": "Postes, candidats et étapes de sélection.",
      "Volume e estado de entregas realizadas.": "Volume et état des livraisons effectuées.",
      "Área conceptual para acompanhar as actividades e etapas do ciclo profissional.": "Espace conceptuel pour suivre les activités et les étapes du parcours professionnel.",
      "Área conceptual para acompanhar os recursos e as operações logísticas.": "Espace conceptuel pour suivre les ressources et les opérations logistiques.",
      "Área conceptual para coordenar tarefas, turnos e responsabilidades logísticas.": "Espace conceptuel pour coordonner les tâches, les horaires et les responsabilités logistiques.",
      "Área conceptual para distribuir tarefas e acompanhar os períodos de fecho.": "Espace conceptuel pour répartir les tâches et suivre les périodes de clôture.",
      "Área conceptual para diário, reconciliação bancária e controlo de movimentos.": "Espace conceptuel pour le journal, le rapprochement bancaire et le contrôle des mouvements.",
      "Área conceptual para organizar dados profissionais, férias e ausências.": "Espace conceptuel pour organiser les données professionnelles, les congés et les absences.",
      "Área de trabalho": "Espace de travail",
      "Última actualização": "Dernière mise à jour",
      "Último fecho": "Dernière clôture",
      "RH": "RH",
      "Hoje": "Aujourd'hui",
      "Operações": "Opérations",
      "Pesquisar nesta página": "Rechercher dans cette page",
      "Nenhum resultado encontrado.": "Aucun résultat trouvé.",
      "Controlo do utilizador": "Contrôle de l'utilisateur",
      "Dados do utilizador": "Détails de l'utilisateur",
      "Perfil e permissões da conta autenticada.": "Profil et autorisations du compte connecté.",
      "Permissões de acesso": "Autorisations d'accès",
      "Permissões atribuídas à conta autenticada.": "Autorisations attribuées au compte connecté.",
      "A sua conta não tem permissões de acesso atribuídas.": "Aucune autorisation d'accès n'est attribuée à votre compte.",
      "Só pode abrir a conta actualmente autenticada.": "Vous ne pouvez ouvrir que le compte actuellement connecté.",
      "ID do utilizador": "ID utilisateur",
      "Finora - início": "Finora - accueil",
      "Indicadores contabilísticos": "Indicateurs comptables",
      "Resumo de lançamentos": "Résumé des écritures",
      "Resumo de relatórios": "Résumé des rapports",
      "Resumo da equipa": "Résumé de l'équipe",
      "Indicadores de logística": "Indicateurs logistiques",
      "Resumo de operações": "Résumé des opérations",
      "Indicadores de recursos humanos": "Indicateurs des ressources humaines",
      "Resumo de colaboradores": "Résumé des employés",
      "Resumo de processos": "Résumé des processus",
      "Contabilidade | Finora": "Comptabilité | Finora",
      "Lançamentos | Contabilidade | Finora": "Écritures | Comptabilité | Finora",
      "Relatórios | Contabilidade | Finora": "Rapports | Comptabilité | Finora",
      "Equipa | Contabilidade | Finora": "Équipe | Comptabilité | Finora",
      "Logística | Finora": "Logistique | Finora",
      "Operações | Logística | Finora": "Opérations | Logistique | Finora",
      "Relatórios | Logística | Finora": "Rapports | Logistique | Finora",
      "Equipa | Logística | Finora": "Équipe | Logistique | Finora",
      "RH | Finora": "RH | Finora",
      "Colaboradores | RH | Finora": "Employés | RH | Finora",
      "Relatórios | RH | Finora": "Rapports | RH | Finora",
      "Processos | RH | Finora": "Processus | RH | Finora"
    },
    "zh-CN": {
      "Acompanhamento": "跟进",
      "Acompanhamento de preparação e envio de encomendas.": "跟踪订单备货和发货。",
      "Acompanhamento de tarefas contabilísticas em curso.": "跟进正在进行的会计任务。",
      "Acompanhe indicadores de colaboradores, ausências e processos da equipa.": "跟踪员工、缺勤和团队流程指标。",
      "Acompanhe o fluxo de produtos, níveis de stock e operações de entrega num único espaço.": "在一个页面中查看产品流转、库存水平和配送操作。",
      "Acompanhe os níveis de stock, movimentos de armazém e preparação de pedidos.": "跟踪库存水平、仓库流转和订单备货。",
      "Actividades de RH abertas": "待处理的人力资源活动",
      "Analise os fluxos de stock, pedidos e desempenho das entregas.": "分析库存流转、订单和配送表现。",
      "Análises logísticas": "物流分析",
      "Artigos monitorizados": "监控商品",
      "Associação de comprovativos aos lançamentos.": "将凭证关联到会计分录。",
      "Ausências planeadas": "计划缺勤",
      "Balancete": "试算表",
      "Balanço": "资产负债表",
      "Balanço, demonstração de resultados e mapas de apoio.": "资产负债表、损益表和辅助报表。",
      "Calendário de fecho": "结账日历",
      "Calendário do exercício": "会计年度日历",
      "Colaboradores": "员工",
      "Colaboradores activos": "在职员工",
      "Colaboradores e pedidos": "员工和申请",
      "Conferência de movimentos bancários e saldos.": "核对银行交易和余额。",
      "Conferência de movimentos e saldos por conta.": "按账户核对交易和余额。",
      "Consulta de existências, localizações e movimentos.": "查看库存、库位和流转记录。",
      "Consulta de saldos e movimentos por conta.": "按账户查看余额和交易。",
      "Consulta e registo de movimentos por data e conta.": "按日期和账户查看并记录交易。",
      "Consulte os principais mapas contabilísticos e acompanhe a evolução do exercício.": "查看主要会计报表并跟踪本会计年度进展。",
      "Consulte perfis profissionais e acompanhe pedidos e ausências da equipa.": "查看员工档案并跟踪团队申请和缺勤。",
      "Contabilidade": "会计",
      "Administração": "管理",
      "Administração, escolher departamento": "管理，选择部门",
      "Faturação, escolher departamento": "开票，选择部门",
      "Contabilidade, escolher departamento": "会计，选择部门",
      "Logística, escolher departamento": "物流，选择部门",
      "RH, escolher departamento": "人力资源，选择部门",
      "Contas reconciliadas": "已对账账户",
      "Dados demonstrativos": "示例数据",
      "Datas importantes e etapas do fecho financeiro.": "财务结账的重要日期和阶段。",
      "Definição de responsáveis por conta e processo.": "指定账户和流程负责人。",
      "Demonstração de resultados": "损益表",
      "Departamento actual": "当前部门",
      "Desempenho de entregas": "配送表现",
      "Desenvolvimento": "发展",
      "Distribuição de colaboradores por função e equipa.": "按职位和团队划分员工。",
      "Distribuídas por responsável": "按负责人分配",
      "Diário contabilístico": "会计日记账",
      "Documentação": "文档",
      "Documentos de suporte": "支持文件",
      "Documentos e informação profissional associada.": "相关专业文件和信息。",
      "Documentos por rever": "待审核文件",
      "Em curso neste período": "本期进行中",
      "Em todos os armazéns": "所有仓库",
      "Entradas, saídas e transferências por período.": "按期间查看入库、出库和调拨。",
      "Entradas, transferências e reposição de produtos.": "产品入库、调拨和补货。",
      "Entregas do período": "本期配送",
      "Entregas e relatórios": "配送和报表",
      "Equipa": "团队",
      "Equipa contabilística": "会计团队",
      "Equipa de Contabilidade": "会计团队",
      "Equipa de Logística": "物流团队",
      "Equipa logística": "物流团队",
      "Equipas e locais de operação atribuídos.": "已分配的团队和运营地点。",
      "Escalas do período": "本期排班",
      "Escolher departamento": "选择部门",
      "Estado das entregas e resumo da actividade logística.": "配送状态和物流活动摘要。",
      "Estado de pedidos": "订单状态",
      "Estado dos processos de selecção em curso.": "正在进行的招聘流程状态。",
      "Estrutura inicial dos relatórios para apoiar a consulta e análise financeira.": "用于财务查看和分析的初始报表结构。",
      "Estrutura inicial dos relatórios para apoiar a gestão das operações.": "用于运营管理的初始报表结构。",
      "Estrutura inicial para consultar os principais indicadores de recursos humanos.": "用于查看人力资源主要指标的初始结构。",
      "Estrutura inicial para organizar as ferramentas do departamento. Este menu permanece integrado no painel principal da Finora.": "用于整理部门工具的初始结构。此菜单仍集成在 Finora 主面板中。",
      "Estrutura inicial para organizar as ferramentas do departamento. O painel mantém o menu principal comum da Finora.": "用于整理部门工具的初始结构。面板保留 Finora 共用的主菜单。",
      "Etapas de acolhimento de novos colaboradores.": "新员工入职步骤。",
      "Exercício actual": "当前会计年度",
      "Exercício em curso": "会计年度进行中",
      "Existências, localizações e movimentos por armazém.": "按仓库查看库存、库位和流转记录。",
      "Fechos a acompanhar": "待跟进的结账",
      "Ferramentas de RH": "人力资源工具",
      "Ferramentas de lançamento": "会计分录工具",
      "Ferramentas de operação": "运营工具",
      "Formação, objectivos e evolução profissional.": "培训、目标和职业发展。",
      "Fornecimentos": "供应",
      "Férias e ausências": "休假和缺勤",
      "Gestão da equipa": "团队管理",
      "Indicadores da equipa": "团队指标",
      "Indicadores disponíveis": "可用指标",
      "Integração": "入职",
      "Integrações planeadas": "计划入职",
      "Itens em stock": "库存商品",
      "Itens pendentes de validação": "待验证项目",
      "Lançamentos": "分录",
      "Lançamentos e diário": "分录和日记账",
      "Lançamentos e reconciliação": "分录和对账",
      "Leitura de proveitos, custos e resultados.": "查看收入、成本和结果。",
      "Mapas de RH": "人力资源报表",
      "Mapas disponíveis": "可用报表",
      "Mapas e análises": "报表和分析",
      "Mapas logísticos": "物流报表",
      "Menu de Contabilidade": "会计菜单",
      "Menu de Logística": "物流菜单",
      "Menu de RH": "人力资源菜单",
      "Menu principal": "主菜单",
      "Menu principal Finora": "Finora 主菜单",
      "Movimentos de stock": "库存流转",
      "Movimentos por validar": "待验证交易",
      "Movimentos recentes": "近期交易",
      "Necessitam de revisão": "需要审核",
      "No período actual": "当前期间",
      "Novos colaboradores": "新员工",
      "Operadores activos": "在职操作员",
      "Operações e stock": "运营和库存",
      "Operações por concluir": "待完成操作",
      "Organize actividades de recrutamento, integração e desenvolvimento profissional.": "组织招聘、入职和职业发展活动。",
      "Organize responsabilidades operacionais e acompanhe as tarefas da equipa.": "安排运营职责并跟踪团队任务。",
      "Organize responsabilidades, tarefas e acompanhamento das actividades contabilísticas.": "安排职责和任务，并跟踪会计活动。",
      "Painel conceptual": "概念面板",
      "Pedidos e expedição": "订单和发货",
      "Pedidos e movimentos": "订单和流转",
      "Pedidos em análise": "审核中的申请",
      "Pedidos em preparação": "备货中的订单",
      "Pedidos pendentes": "待处理申请",
      "Pedidos, aprovação e calendário de ausências.": "申请、审批和缺勤日历。",
      "Pedidos, aprovações e calendário de ausências.": "申请、审批和缺勤日历。",
      "Perfis, equipas e informação profissional.": "档案、团队和职业信息。",
      "Perfis, funções e equipas da organização.": "组织档案、职位和团队。",
      "Período actual": "当前期间",
      "Período contabilístico": "会计期间",
      "Planeamento de horários e actividades em curso.": "排班计划和正在进行的活动。",
      "Por acompanhar": "待跟进",
      "Por acompanhar pela equipa": "团队待跟进",
      "Preparação, separação e envio de encomendas.": "订单备货、拣货和发货。",
      "Processos": "流程",
      "Processos da equipa": "团队流程",
      "Processos de recrutamento": "招聘流程",
      "Processos de selecção e indicadores de equipa.": "招聘流程和团队指标。",
      "Processos e equipa": "流程和团队",
      "Processos em curso": "进行中的流程",
      "Produtos monitorizados": "监控产品",
      "Página conceptual": "概念页面",
      "Quadro de pessoal": "员工名册",
      "Reconciliação": "对账",
      "Reconciliação bancária": "银行对账",
      "Reconciliações": "对账",
      "Recrutamento": "招聘",
      "Recrutamento e relatórios": "招聘和报表",
      "Recursos Humanos": "人力资源",
      "Registe movimentos e acompanhe a correspondência entre contas, documentos e extractos.": "记录交易并核对账户、文件和对账单。",
      "Registo e consulta de movimentos contabilísticos.": "记录和查看会计交易。",
      "Registos da organização": "组织记录",
      "Registos demonstrativos": "示例记录",
      "Registos do período": "本期记录",
      "Registos neste mês": "本月记录",
      "Relatórios conceptuais": "概念报表",
      "Relatórios de RH": "人力资源报表",
      "Relatórios financeiros": "财务报表",
      "Relatórios logísticos": "物流报表",
      "Responsabilidades": "职责",
      "Responsáveis": "负责人",
      "Responsáveis de armazém": "仓库负责人",
      "Resumo da posição financeira por período.": "按期间汇总财务状况。",
      "Resumo da preparação e expedição de encomendas.": "订单备货和发货摘要。",
      "Resumo de ausências e períodos planeados.": "缺勤和计划期间摘要。",
      "Resumo de tarefas pendentes e concluídas.": "待办和已完成任务摘要。",
      "Stock e armazéns": "库存和仓库",
      "Tarefas activas": "进行中的任务",
      "Tarefas e prazos": "任务和截止日期",
      "Tarefas em curso": "进行中的任务",
      "Turnos e tarefas": "班次和任务",
      "Turnos planeados": "计划班次",
      "Uma visão centralizada da actividade contabilística, reconciliações e obrigações financeiras.": "集中查看会计活动、对账和财务义务。",
      "Uma visão geral de colaboradores, processos internos e actividades da equipa.": "员工、内部流程和团队活动概览。",
      "Vagas em acompanhamento": "跟进中的职位",
      "Vagas, candidatos e etapas de selecção.": "职位、候选人和招聘阶段。",
      "Volume e estado de entregas realizadas.": "已完成配送的数量和状态。",
      "Área conceptual para acompanhar as actividades e etapas do ciclo profissional.": "用于跟踪员工职业周期活动和阶段的概念区域。",
      "Área conceptual para acompanhar os recursos e as operações logísticas.": "用于跟踪物流资源和运营的概念区域。",
      "Área conceptual para coordenar tarefas, turnos e responsabilidades logísticas.": "用于协调物流任务、班次和职责的概念区域。",
      "Área conceptual para distribuir tarefas e acompanhar os períodos de fecho.": "用于分配任务和跟踪结账期间的概念区域。",
      "Área conceptual para diário, reconciliação bancária e controlo de movimentos.": "用于日记账、银行对账和交易控制的概念区域。",
      "Área conceptual para organizar dados profissionais, férias e ausências.": "用于整理职业资料、休假和缺勤的概念区域。",
      "Área de trabalho": "工作区",
      "Última actualização": "上次更新",
      "Último fecho": "上次结账",
      "RH": "人力资源",
      "Hoje": "今天",
      "Operações": "运营",
      "Pesquisar nesta página": "搜索此页面",
      "Nenhum resultado encontrado.": "未找到结果。",
      "Controlo do utilizador": "用户控制",
      "Dados do utilizador": "用户信息",
      "Perfil e permissões da conta autenticada.": "当前登录账户的资料和权限。",
      "Permissões de acesso": "访问权限",
      "Permissões atribuídas à conta autenticada.": "分配给当前登录账户的权限。",
      "A sua conta não tem permissões de acesso atribuídas.": "您的账户未分配访问权限。",
      "Só pode abrir a conta actualmente autenticada.": "您只能打开当前登录的账户。",
      "ID do utilizador": "用户 ID",
      "Finora - início": "Finora - 首页",
      "Indicadores contabilísticos": "会计指标",
      "Resumo de lançamentos": "分录摘要",
      "Resumo de relatórios": "报表摘要",
      "Resumo da equipa": "团队摘要",
      "Indicadores de logística": "物流指标",
      "Resumo de operações": "运营摘要",
      "Indicadores de recursos humanos": "人力资源指标",
      "Resumo de colaboradores": "员工摘要",
      "Resumo de processos": "流程摘要",
      "Contabilidade | Finora": "会计 | Finora",
      "Lançamentos | Contabilidade | Finora": "分录 | 会计 | Finora",
      "Relatórios | Contabilidade | Finora": "报表 | 会计 | Finora",
      "Equipa | Contabilidade | Finora": "团队 | 会计 | Finora",
      "Logística | Finora": "物流 | Finora",
      "Operações | Logística | Finora": "运营 | 物流 | Finora",
      "Relatórios | Logística | Finora": "报表 | 物流 | Finora",
      "Equipa | Logística | Finora": "团队 | 物流 | Finora",
      "RH | Finora": "人力资源 | Finora",
      "Colaboradores | RH | Finora": "员工 | 人力资源 | Finora",
      "Relatórios | RH | Finora": "报表 | 人力资源 | Finora",
      "Processos | RH | Finora": "流程 | 人力资源 | Finora"
    }
  };
  Object.assign(translations.en, departmentTranslations.en);
  Object.assign(translations.fr, departmentTranslations.fr);
  Object.assign(translations["zh-CN"], departmentTranslations["zh-CN"]);

  const runtimeTranslations = {
    en: {
      "Faturação | Finora": "Invoicing | Finora",
      "Editor visual": "Visual editor",
      "Os dados do utilizador foram actualizados nesta demonstração.": "User details were updated in this demo.",
      "Dados actualizados; a palavra-passe não foi guardada. Ligue um serviço seguro de autenticação para alterá-la.": "Details updated; the password was not saved. Connect a secure authentication service to change it.",
      "Utilizador criado nesta demonstração; a palavra-passe não foi guardada num serviço seguro.": "User created in this demo; the password was not saved to a secure service.",
      "Este e-mail já tem acesso ou um convite pendente.": "This email already has access or a pending invitation.",
      "Já existe um perfil com este nome.": "A profile with this name already exists.",
      "Perfil actualizado nesta demonstração.": "Profile updated in this demo.",
      "Perfil criado nesta demonstração.": "Profile created in this demo.",
      "Actualize o nome, a descrição e o nível de acesso deste perfil.": "Update this profile's name, description, and access level.",
      "Defina um perfil e os módulos a que terá acesso.": "Set a profile and the modules it can access.",
      "O desconto não pode exceder o subtotal e o imposto.": "The discount cannot exceed the subtotal and tax.",
      "A data de vencimento deve ser igual ou posterior à data de emissão.": "The due date must be on or after the issue date.",
      "O envio por e-mail ainda não está configurado.": "Email delivery is not configured yet.",
      "O envio de notificações será ligado ao serviço de faturação.": "Notifications will be connected to the invoicing service.",
      "Está na primeira página de facturas.": "You are on the first page of invoices.",
      "As páginas seguintes serão carregadas quando os dados estiverem ligados.": "The next pages will load when data is connected.",
      "Não indicada": "Not specified",
      "Não indicado": "Not specified",
      "Pré-visualização da factura": "Invoice preview",
      "As condições não foram cumpridas.": "The conditions were not met.",
      "Os dados guardados dos workflows estão inválidos.": "The saved workflow data is invalid.",
      "Os dados guardados dos workflows estão incompletos.": "The saved workflow data is incomplete.",
      "Seleccione um evento válido.": "Select a valid event.",
      "Seleccione pelo menos uma acção.": "Select at least one action.",
      "Uma das acções seleccionadas não é válida.": "One of the selected actions is invalid.",
      "Não foi possível encontrar este workflow.": "This workflow could not be found.",
      "Não foi possível encontrar esta tarefa.": "This task could not be found.",
      "notificação criada": "notification created",
      "tarefa criada": "task created",
      "O utilizador \"{name}\" será removido da empresa.": "The user \"{name}\" will be removed from the company.",
      "O perfil \"{name}\" será removido permanentemente.": "The profile \"{name}\" will be permanently removed.",
      "{count} utilizador(es) usam \"{name}\". Escolha outro perfil para reatribuir antes de eliminar.": "{count} user(s) use \"{name}\". Choose another profile to reassign them before deleting it.",
      "Perfil \"{name}\" eliminado; os utilizadores foram reatribuídos a \"{replacementRole}\".": "Profile \"{name}\" deleted; users were reassigned to \"{replacementRole}\".",
      "O workflow \"{name}\" será removido. O histórico de execuções será mantido.": "The workflow \"{name}\" will be removed. Run history will be kept.",
      "Hoje, {time}": "Today, {time}",
      "Ontem, {time}": "Yesterday, {time}",
      "Agora": "Now",
      "Out {day}": "Oct {day}",
      "Criar workflow | Finora": "Create workflow | Finora",
      "AGT | Finora": "AGT | Finora",
      "Finora - início": "Finora - home",
      "Recolher painel": "Collapse sidebar",
      "Expandir painel": "Expand sidebar",
      "Abrir submenu de clientes": "Open clients submenu",
      "Empresas e utilizadores": "Companies and users",
      "Opções do perfil": "Profile options",
      "Empresa atual: St. Andrews": "Current company: St. Andrews",
      "Idioma": "Language",
      "Notificações": "Notifications",
      "Out {day}, {year}": "Oct {day}, {year}",
      "Nov {day}, {year}": "Nov {day}, {year}",
      "Out {startDay} – Out {endDay}, {year}": "Oct {startDay} – Oct {endDay}, {year}",
      "{day} Nov, {year}": "Nov {day}, {year}",
      "• Pendente": "• Pending",
      "• Pago": "• Paid",
      "• Vencido": "• Overdue",
      "• Rascunho": "• Draft",
      "Com acesso à empresa": "Has company access",
      "Todos": "All",
      "A mostrar {count} utilizadores": "Showing {count} users",
      "Número de factura": "Invoice number",
      "Data de vencimento": "Due date",
      "Estado": "Status",
      "Seleccione um cliente": "Select a client",
      "Página 1 of 15": "Page 1 of 15",
      "Página 1 of 25": "Page 1 of 25",
      "$2m": "$2M",
      "$4m": "$4M",
      "$6m": "$6M",
      "$8m": "$8M",
      "Configurar primeiro administrador": "Set up first administrator",
      "Configuração inicial": "Initial setup",
      "Crie a empresa e a conta do primeiro administrador.": "Create the company and the first administrator account.",
      "Disponível apenas neste computador.": "Available only on this computer.",
      "Nome da empresa": "Company name",
      "Criar administrador": "Create administrator",
      "Utilizadores dos clientes": "Client users",
      "Gira as contas de acesso dos clientes ao portal Finora.": "Manage clients' access accounts for the Finora portal.",
      "Crie contas para os clientes consultarem apenas os seus próprios documentos.": "Create accounts so clients can view only their own documents.",
      "Contas do portal": "Portal accounts",
      "Pesquisar por nome, e-mail ou cliente": "Search by name, email, or client",
      "Utilizador": "User",
      "Cliente": "Client",
      "Criado em": "Created",
      "Revogar acesso": "Revoke access",
      "Ainda não existem utilizadores de clientes.": "There are no client users yet.",
      "Adicione primeiro um cliente para criar uma conta de portal.": "Add a client before creating a portal account.",
      "A carregar utilizadores…": "Loading users…",
      "{count} utilizador(es) apresentados.": "{count} user(s) shown.",
      "Criar utilizador do cliente": "Create client user",
      "A conta terá acesso apenas ao portal e aos documentos do cliente seleccionado.": "The account can access only the portal and the selected client's documents.",
      "E-mail de início de sessão": "Sign-in email",
      "Cancelar": "Cancel",
      "Criar conta": "Create account",
      "Portal do cliente": "Client portal",
      "As minhas facturas": "My invoices",
      "Ainda não existem facturas.": "There are no invoices yet.",
      "Terminar sessão": "Sign out",
      "Não foi possível verificar o acesso": "Unable to verify access",
      "A verificar o acesso…": "Verifying access…",
      "Tentar novamente": "Try again",
      "Email or password is incorrect.": "Email or password is incorrect.",
      "Enter a valid email address and password.": "Enter a valid email address and password.",
      "Initial setup has already been completed.": "Initial setup has already been completed.",
      "The company or account already exists.": "The company or account already exists.",
      "Keep at least one active company user with user and profile management permissions.": "Keep at least one active company user with user and profile management permissions.",
      "You cannot delete the account currently in use.": "You cannot delete the account currently in use.",
      "Your account is not permitted to access this resource.": "Your account is not permitted to access this resource.",
      "The request could not be verified.": "The request could not be verified.",
      "Revogar o acesso de {name}?": "Revoke access for {name}?",
      "Utilizador criado.": "User created.",
      "Dados actualizados.": "Details updated.",
      "Registo eliminado.": "Record deleted.",
      "Consultar o painel": "View the dashboard",
      "Consultar facturas": "View invoices",
      "Gerir facturas": "Manage invoices",
      "Consultar clientes": "View clients",
      "Gerir clientes": "Manage clients",
      "Consultar empresas": "View companies",
      "Gerir empresas": "Manage companies",
      "Consultar produtos": "View products",
      "Gerir produtos": "Manage products",
      "Consultar pagamentos": "View payments",
      "Gerir pagamentos": "Manage payments",
      "Consultar subscrições": "View subscriptions",
      "Gerir subscrições": "Manage subscriptions",
      "Consultar logística": "View logistics",
      "Gerir logística": "Manage logistics",
      "Consultar AGT": "View AGT",
      "Gerir AGT": "Manage AGT",
      "Consultar relatórios": "View reports",
      "Consultar workflows": "View workflows",
      "Gerir workflows": "Manage workflows",
      "Consultar utilizadores da empresa": "View company users",
      "Gerir utilizadores da empresa": "Manage company users",
      "Gerir perfis e permissões": "Manage profiles and permissions",
      "Consultar utilizadores dos clientes": "View client users",
      "Gerir utilizadores dos clientes": "Manage client users",
      "Initial administrator setup is unavailable.": "Initial administrator setup is unavailable.",
      "A iniciar sessão…": "Signing in…",
      "A criar administrador…": "Creating administrator…",
      "Não foi possível contactar o servidor. Verifique a ligação e tente novamente.": "Unable to contact the server. Check your connection and try again.",
      "Painel e opções": "Dashboard and settings",
      "Facturação e pagamentos": "Invoicing and payments",
      "Clientes e produtos": "Clients and products",
      "Empresa e utilizadores": "Company and users",
      "Operações": "Operations",
      "Relatórios e workflows": "Reports and workflows",
      "Acessos do portal de clientes": "Client portal access",
      "Outras permissões": "Other permissions",
      "A carregar página…": "Loading page…",
      "Formato de exportação": "Export format",
      "Intervalo personalizado": "Custom date range",
      "Intervalo de datas": "Date range",
      "Data inicial": "Start date",
      "Data final": "End date",
      "Aplicar": "Apply",
      "Cancelar": "Cancel",
      "Hoje": "Today",
      "Período inválido.": "Invalid date range.",
      "Permissões de consulta": "Viewing permissions",
      "Permissões de gestão": "Management permissions",
      "Escolha cada permissão separadamente.": "Choose each permission separately.",
      "Seleccionar todas as permissões": "Select all permissions",
      "Detalhes do utilizador": "User details",
      "Consulte os dados e a função atribuída a este utilizador.": "View this user's details and assigned role.",
      "Master": "Master",
      "Administrator": "Administrator",
      "{count} permissões": "{count} permissions",
      "{count} utilizador(es) usam \"{name}\".": "{count} user(s) use \"{name}\".",
      "Consultar opções da aplicação": "View application settings",
      "A name, valid email, password of at least 8 characters, and access profile are required.": "A name, valid email, password of at least 8 characters, and access profile are required.",
      "The user details, email, and access profile are invalid.": "The user details, email, and access profile are invalid.",
      "The profile details and permission list are invalid.": "The profile details and permission list are invalid.",
      "One or more permission codes are not recognized.": "One or more permission codes are not recognized.",
      "The selected profile is not available for this company.": "The selected profile is not available for this company.",
      "The selected client is not available for this company.": "The selected client is not available for this company.",
      "Select a client and provide a name, valid email, and password of at least 8 characters.": "Select a client and provide a name, valid email, and password of at least 8 characters."
    },
    fr: {
      "Faturação | Finora": "Facturation | Finora",
      "Criar workflow | Finora": "Créer un flux de travail | Finora",
      "AGT | Finora": "AGT | Finora",
      "Os dados do utilizador foram actualizados nesta demonstração.": "Les informations de l'utilisateur ont été mises à jour dans cette démonstration.",
      "Dados actualizados; a palavra-passe não foi guardada. Ligue um serviço seguro de autenticação para alterá-la.": "Informations mises à jour ; le mot de passe n'a pas été enregistré. Connectez un service d'authentification sécurisé pour le modifier.",
      "Utilizador criado nesta demonstração; a palavra-passe não foi guardada num serviço seguro.": "Utilisateur créé dans cette démonstration ; le mot de passe n'a pas été enregistré dans un service sécurisé.",
      "Este e-mail já tem acesso ou um convite pendente.": "Cette adresse e-mail dispose déjà d'un accès ou d'une invitation en attente.",
      "Já existe um perfil com este nome.": "Un profil portant ce nom existe déjà.",
      "Perfil actualizado nesta demonstração.": "Profil mis à jour dans cette démonstration.",
      "Perfil criado nesta demonstração.": "Profil créé dans cette démonstration.",
      "Actualize o nome, a descrição e o nível de acesso deste perfil.": "Mettez à jour le nom, la description et le niveau d'accès de ce profil.",
      "Defina um perfil e os módulos a que terá acesso.": "Définissez un profil et les modules auxquels il aura accès.",
      "O desconto não pode exceder o subtotal e o imposto.": "La remise ne peut pas dépasser le sous-total et la taxe.",
      "A data de vencimento deve ser igual ou posterior à data de emissão.": "La date d'échéance doit être égale ou postérieure à la date d'émission.",
      "O envio por e-mail ainda não está configurado.": "L'envoi par e-mail n'est pas encore configuré.",
      "O envio de notificações será ligado ao serviço de faturação.": "Les notifications seront connectées au service de facturation.",
      "Está na primeira página de facturas.": "Vous êtes sur la première page de factures.",
      "As páginas seguintes serão carregadas quando os dados estiverem ligados.": "Les pages suivantes seront chargées lorsque les données seront connectées.",
      "Não indicada": "Non renseignée",
      "Não indicado": "Non renseigné",
      "Pré-visualização da factura": "Aperçu de la facture",
      "As condições não foram cumpridas.": "Les conditions n'ont pas été remplies.",
      "Os dados guardados dos workflows estão inválidos.": "Les données enregistrées des flux de travail sont invalides.",
      "Os dados guardados dos workflows estão incompletos.": "Les données enregistrées des flux de travail sont incomplètes.",
      "Seleccione um evento válido.": "Sélectionnez un événement valide.",
      "Seleccione pelo menos uma acção.": "Sélectionnez au moins une action.",
      "Uma das acções seleccionadas não é válida.": "L'une des actions sélectionnées n'est pas valide.",
      "Não foi possível encontrar este workflow.": "Impossible de trouver ce flux de travail.",
      "Não foi possível encontrar esta tarefa.": "Impossible de trouver cette tâche.",
      "notificação criada": "notification créée",
      "tarefa criada": "tâche créée",
      "O utilizador \"{name}\" será removido da empresa.": "L'utilisateur « {name} » sera supprimé de l'entreprise.",
      "O perfil \"{name}\" será removido permanentemente.": "Le profil « {name} » sera supprimé définitivement.",
      "{count} utilizador(es) usam \"{name}\". Escolha outro perfil para reatribuir antes de eliminar.": "{count} utilisateur(s) utilisent « {name} ». Choisissez un autre profil pour les réattribuer avant la suppression.",
      "Perfil \"{name}\" eliminado; os utilizadores foram reatribuídos a \"{replacementRole}\".": "Profil « {name} » supprimé ; les utilisateurs ont été réattribués à « {replacementRole} ».",
      "O workflow \"{name}\" será removido. O histórico de execuções será mantido.": "Le flux de travail « {name} » sera supprimé. L'historique des exécutions sera conservé.",
      "Hoje, {time}": "Aujourd'hui à {time}",
      "Ontem, {time}": "Hier à {time}",
      "Agora": "Maintenant",
      "Out {day}": "{day} oct.",
      "Finora - início": "Accueil Finora",
      "Recolher painel": "Réduire le panneau",
      "Expandir painel": "Développer le panneau",
      "Abrir submenu de clientes": "Ouvrir le sous-menu des clients",
      "Empresas e utilizadores": "Entreprises et utilisateurs",
      "Opções do perfil": "Options du profil",
      "Empresa atual: St. Andrews": "Entreprise actuelle : St. Andrews",
      "Idioma": "Langue",
      "Notificações": "Notifications",
      "Out {day}, {year}": "{day} oct. {year}",
      "Nov {day}, {year}": "{day} nov. {year}",
      "Out {startDay} – Out {endDay}, {year}": "Du {startDay} au {endDay} oct. {year}",
      "{day} Nov, {year}": "{day} nov. {year}",
      "• Pendente": "• En attente",
      "• Pago": "• Payée",
      "• Vencido": "• En retard",
      "• Rascunho": "• Brouillon",
      "Com acesso à empresa": "A un accès à l'entreprise",
      "Todos": "Tous",
      "A mostrar {count} utilizadores": "Affichage de {count} utilisateurs",
      "Número de factura": "Numéro de facture",
      "Data de vencimento": "Date d'échéance",
      "Estado": "Statut",
      "Seleccione um cliente": "Sélectionnez un client",
      "Página 1 of 15": "Page 1 sur 15",
      "Página 1 of 25": "Page 1 sur 25",
      "$2m": "2 M$",
      "$4m": "4 M$",
      "$6m": "6 M$",
      "$8m": "8 M$",
      "Configurar primeiro administrador": "Configurer le premier administrateur",
      "Configuração inicial": "Configuration initiale",
      "Crie a empresa e a conta do primeiro administrador.": "Créez l'entreprise et le compte du premier administrateur.",
      "Disponível apenas neste computador.": "Disponible uniquement sur cet ordinateur.",
      "Nome da empresa": "Nom de l'entreprise",
      "Criar administrador": "Créer l'administrateur",
      "Utilizadores dos clientes": "Utilisateurs des clients",
      "Gira as contas de acesso dos clientes ao portal Finora.": "Gérez les comptes d'accès des clients au portail Finora.",
      "Crie contas para os clientes consultarem apenas os seus próprios documentos.": "Créez des comptes permettant aux clients de consulter uniquement leurs propres documents.",
      "Contas do portal": "Comptes du portail",
      "Pesquisar por nome, e-mail ou cliente": "Rechercher par nom, e-mail ou client",
      "Utilizador": "Utilisateur",
      "Cliente": "Client",
      "Criado em": "Créé le",
      "Revogar acesso": "Révoquer l'accès",
      "Ainda não existem utilizadores de clientes.": "Aucun utilisateur client pour le moment.",
      "Adicione primeiro um cliente para criar uma conta de portal.": "Ajoutez d'abord un client pour créer un compte portail.",
      "A carregar utilizadores…": "Chargement des utilisateurs…",
      "{count} utilizador(es) apresentados.": "{count} utilisateur(s) affiché(s).",
      "Criar utilizador do cliente": "Créer un utilisateur client",
      "A conta terá acesso apenas ao portal e aos documentos do cliente seleccionado.": "Le compte aura accès uniquement au portail et aux documents du client sélectionné.",
      "E-mail de início de sessão": "E-mail de connexion",
      "Cancelar": "Annuler",
      "Criar conta": "Créer le compte",
      "Portal do cliente": "Portail client",
      "As minhas facturas": "Mes factures",
      "Ainda não existem facturas.": "Aucune facture pour le moment.",
      "Terminar sessão": "Se déconnecter",
      "Não foi possível verificar o acesso": "Impossible de vérifier l'accès",
      "A verificar o acesso…": "Vérification de l'accès…",
      "Tentar novamente": "Réessayer",
      "Email or password is incorrect.": "L'adresse e-mail ou le mot de passe est incorrect.",
      "Enter a valid email address and password.": "Saisissez une adresse e-mail et un mot de passe valides.",
      "Initial setup has already been completed.": "La configuration initiale est déjà terminée.",
      "The company or account already exists.": "L'entreprise ou le compte existe déjà.",
      "Keep at least one active company user with user and profile management permissions.": "Conservez au moins un utilisateur actif avec les droits de gestion des utilisateurs et des profils.",
      "You cannot delete the account currently in use.": "Vous ne pouvez pas supprimer le compte actuellement utilisé.",
      "Your account is not permitted to access this resource.": "Votre compte n'est pas autorisé à accéder à cette ressource.",
      "The request could not be verified.": "La requête n'a pas pu être vérifiée.",
      "Revogar o acesso de {name}?": "Révoquer l'accès de {name} ?",
      "Utilizador criado.": "Utilisateur créé.",
      "Dados actualizados.": "Informations mises à jour.",
      "Registo eliminado.": "Enregistrement supprimé.",
      "Consultar o painel": "Consulter le tableau de bord",
      "Consultar facturas": "Consulter les factures",
      "Gerir facturas": "Gérer les factures",
      "Consultar clientes": "Consulter les clients",
      "Gerir clientes": "Gérer les clients",
      "Consultar empresas": "Consulter les entreprises",
      "Gerir empresas": "Gérer les entreprises",
      "Consultar produtos": "Consulter les produits",
      "Gerir produtos": "Gérer les produits",
      "Consultar pagamentos": "Consulter les paiements",
      "Gerir pagamentos": "Gérer les paiements",
      "Consultar subscrições": "Consulter les abonnements",
      "Gerir subscrições": "Gérer les abonnements",
      "Consultar logística": "Consulter la logistique",
      "Gerir logística": "Gérer la logistique",
      "Consultar AGT": "Consulter AGT",
      "Gerir AGT": "Gérer AGT",
      "Consultar relatórios": "Consulter les rapports",
      "Consultar workflows": "Consulter les flux de travail",
      "Gerir workflows": "Gérer les flux de travail",
      "Consultar utilizadores da empresa": "Consulter les utilisateurs de l'entreprise",
      "Gerir utilizadores da empresa": "Gérer les utilisateurs de l'entreprise",
      "Gerir perfis e permissões": "Gérer les profils et les autorisations",
      "Consultar utilizadores dos clientes": "Consulter les utilisateurs clients",
      "Gerir utilizadores dos clientes": "Gérer les utilisateurs clients",
      "Initial administrator setup is unavailable.": "La configuration initiale de l'administrateur n'est pas disponible.",
      "A iniciar sessão…": "Connexion en cours…",
      "A criar administrador…": "Création de l'administrateur…",
      "Não foi possível contactar o servidor. Verifique a ligação e tente novamente.": "Impossible de contacter le serveur. Vérifiez votre connexion et réessayez.",
      "Painel e opções": "Tableau de bord et paramètres",
      "Facturação e pagamentos": "Facturation et paiements",
      "Clientes e produtos": "Clients et produits",
      "Empresa e utilizadores": "Entreprise et utilisateurs",
      "Operações": "Opérations",
      "Relatórios e workflows": "Rapports et flux de travail",
      "Acessos do portal de clientes": "Accès au portail client",
      "Outras permissões": "Autres autorisations",
      "A carregar página…": "Chargement de la page…",
      "Formato de exportação": "Format d'exportation",
      "Intervalo personalizado": "Plage personnalisée",
      "Intervalo de datas": "Plage de dates",
      "Data inicial": "Date de début",
      "Data final": "Date de fin",
      "Aplicar": "Appliquer",
      "Cancelar": "Annuler",
      "Hoje": "Aujourd'hui",
      "Período inválido.": "Plage de dates invalide.",
      "Permissões de consulta": "Autorisations de consultation",
      "Permissões de gestão": "Autorisations de gestion",
      "Escolha cada permissão separadamente.": "Choisissez chaque autorisation séparément.",
      "Seleccionar todas as permissões": "Sélectionner toutes les autorisations",
      "Detalhes do utilizador": "Détails de l'utilisateur",
      "Consulte os dados e a função atribuída a este utilizador.": "Consultez les informations et le rôle attribué à cet utilisateur.",
      "Master": "Master",
      "Administrator": "Administrateur",
      "{count} permissões": "{count} autorisations",
      "{count} utilizador(es) usam \"{name}\".": "{count} utilisateur(s) utilisent « {name} ».",
      "Consultar opções da aplicação": "Consulter les paramètres de l'application",
      "A name, valid email, password of at least 8 characters, and access profile are required.": "Un nom, une adresse e-mail valide, un mot de passe d'au moins 8 caractères et un profil sont requis.",
      "The user details, email, and access profile are invalid.": "Les informations utilisateur, l'adresse e-mail et le profil sont invalides.",
      "The profile details and permission list are invalid.": "Les informations du profil et la liste des autorisations sont invalides.",
      "One or more permission codes are not recognized.": "Un ou plusieurs codes d'autorisation ne sont pas reconnus.",
      "The selected profile is not available for this company.": "Le profil sélectionné n'est pas disponible pour cette entreprise.",
      "The selected client is not available for this company.": "Le client sélectionné n'est pas disponible pour cette entreprise.",
      "Select a client and provide a name, valid email, and password of at least 8 characters.": "Sélectionnez un client et indiquez un nom, une adresse e-mail valide et un mot de passe d'au moins 8 caractères."
    },
    "zh-CN": {
      "Faturação | Finora": "开票 | Finora",
      "Criar workflow | Finora": "创建工作流 | Finora",
      "AGT | Finora": "AGT | Finora",
      "Os dados do utilizador foram actualizados nesta demonstração.": "已在此演示中更新用户信息。",
      "Dados actualizados; a palavra-passe não foi guardada. Ligue um serviço seguro de autenticação para alterá-la.": "信息已更新；密码未保存。请连接安全的身份验证服务以更改密码。",
      "Utilizador criado nesta demonstração; a palavra-passe não foi guardada num serviço seguro.": "已在此演示中创建用户；密码未保存到安全服务。",
      "Este e-mail já tem acesso ou um convite pendente.": "此电子邮件已拥有访问权限或待处理邀请。",
      "Já existe um perfil com este nome.": "已存在同名角色。",
      "Perfil actualizado nesta demonstração.": "已在此演示中更新角色。",
      "Perfil criado nesta demonstração.": "已在此演示中创建角色。",
      "Actualize o nome, a descrição e o nível de acesso deste perfil.": "更新此角色的名称、描述和访问级别。",
      "Defina um perfil e os módulos a que terá acesso.": "设置角色及其可访问的模块。",
      "O desconto não pode exceder o subtotal e o imposto.": "折扣不能超过小计和税费。",
      "A data de vencimento deve ser igual ou posterior à data de emissão.": "到期日必须等于或晚于开票日期。",
      "O envio por e-mail ainda não está configurado.": "尚未配置电子邮件发送。",
      "O envio de notificações será ligado ao serviço de faturação.": "通知功能将连接到开票服务。",
      "Está na primeira página de facturas.": "当前为发票第一页。",
      "As páginas seguintes serão carregadas quando os dados estiverem ligados.": "连接数据后将加载后续页面。",
      "Não indicada": "未提供",
      "Não indicado": "未提供",
      "Pré-visualização da factura": "发票预览",
      "As condições não foram cumpridas.": "未满足条件。",
      "Os dados guardados dos workflows estão inválidos.": "已保存的工作流数据无效。",
      "Os dados guardados dos workflows estão incompletos.": "已保存的工作流数据不完整。",
      "Seleccione um evento válido.": "请选择有效事件。",
      "Seleccione pelo menos uma acção.": "请至少选择一项操作。",
      "Uma das acções seleccionadas não é válida.": "所选操作中有一项无效。",
      "Não foi possível encontrar este workflow.": "找不到此工作流。",
      "Não foi possível encontrar esta tarefa.": "找不到此任务。",
      "notificação criada": "已创建通知",
      "tarefa criada": "已创建任务",
      "O utilizador \"{name}\" será removido da empresa.": "用户“{name}”将从公司中移除。",
      "O perfil \"{name}\" será removido permanentemente.": "角色“{name}”将被永久删除。",
      "{count} utilizador(es) usam \"{name}\". Escolha outro perfil para reatribuir antes de eliminar.": "{count} 位用户正在使用“{name}”。删除前请选择其他角色重新分配。",
      "Perfil \"{name}\" eliminado; os utilizadores foram reatribuídos a \"{replacementRole}\".": "已删除角色“{name}”；用户已重新分配到“{replacementRole}”。",
      "O workflow \"{name}\" será removido. O histórico de execuções será mantido.": "将删除工作流“{name}”。运行历史记录将保留。",
      "Hoje, {time}": "今天 {time}",
      "Ontem, {time}": "昨天 {time}",
      "Agora": "现在",
      "Out {day}": "10月{day}日",
      "Finora - início": "Finora 首页",
      "Recolher painel": "收起侧边栏",
      "Expandir painel": "展开侧边栏",
      "Abrir submenu de clientes": "打开客户子菜单",
      "Empresas e utilizadores": "公司和用户",
      "Opções do perfil": "个人资料选项",
      "Empresa atual: St. Andrews": "当前公司：St. Andrews",
      "Idioma": "语言",
      "Notificações": "通知",
      "Out {day}, {year}": "{year}年10月{day}日",
      "Nov {day}, {year}": "{year}年11月{day}日",
      "Out {startDay} – Out {endDay}, {year}": "{year}年10月{startDay}日至10月{endDay}日",
      "{day} Nov, {year}": "{year}年11月{day}日",
      "• Pendente": "• 待处理",
      "• Pago": "• 已付款",
      "• Vencido": "• 已逾期",
      "• Rascunho": "• 草稿",
      "Com acesso à empresa": "拥有公司访问权限",
      "Todos": "全部",
      "A mostrar {count} utilizadores": "显示 {count} 位用户",
      "Número de factura": "发票编号",
      "Data de vencimento": "到期日",
      "Estado": "状态",
      "Seleccione um cliente": "选择客户",
      "Página 1 of 15": "第 1 页，共 15 页",
      "Página 1 of 25": "第 1 页，共 25 页",
      "$2m": "200万美元",
      "$4m": "400万美元",
      "$6m": "600万美元",
      "$8m": "800万美元",
      "Configurar primeiro administrador": "设置首位管理员",
      "Configuração inicial": "初始设置",
      "Crie a empresa e a conta do primeiro administrador.": "创建公司和首位管理员帐户。",
      "Disponível apenas neste computador.": "仅可在此计算机上使用。",
      "Nome da empresa": "公司名称",
      "Criar administrador": "创建管理员",
      "Utilizadores dos clientes": "客户用户",
      "Gira as contas de acesso dos clientes ao portal Finora.": "管理客户访问 Finora 门户的帐户。",
      "Crie contas para os clientes consultarem apenas os seus próprios documentos.": "创建帐户，让客户仅查看自己的文档。",
      "Contas do portal": "门户帐户",
      "Pesquisar por nome, e-mail ou cliente": "按姓名、电子邮件或客户搜索",
      "Utilizador": "用户",
      "Cliente": "客户",
      "Criado em": "创建时间",
      "Revogar acesso": "撤销访问权限",
      "Ainda não existem utilizadores de clientes.": "还没有客户用户。",
      "Adicione primeiro um cliente para criar uma conta de portal.": "请先添加客户，再创建门户帐户。",
      "A carregar utilizadores…": "正在加载用户…",
      "{count} utilizador(es) apresentados.": "显示 {count} 位用户。",
      "Criar utilizador do cliente": "创建客户用户",
      "A conta terá acesso apenas ao portal e aos documentos do cliente seleccionado.": "该帐户只能访问门户和所选客户的文档。",
      "E-mail de início de sessão": "登录电子邮件",
      "Cancelar": "取消",
      "Criar conta": "创建帐户",
      "Portal do cliente": "客户门户",
      "As minhas facturas": "我的发票",
      "Ainda não existem facturas.": "暂无发票。",
      "Terminar sessão": "退出登录",
      "Não foi possível verificar o acesso": "无法验证访问权限",
      "A verificar o acesso…": "正在验证访问权限…",
      "Tentar novamente": "重试",
      "Email or password is incorrect.": "电子邮件或密码错误。",
      "Enter a valid email address and password.": "请输入有效的电子邮件地址和密码。",
      "Initial setup has already been completed.": "初始设置已完成。",
      "The company or account already exists.": "公司或帐户已存在。",
      "Keep at least one active company user with user and profile management permissions.": "至少保留一个具有用户和角色管理权限的有效公司用户。",
      "You cannot delete the account currently in use.": "不能删除当前正在使用的帐户。",
      "Your account is not permitted to access this resource.": "您的帐户无权访问此资源。",
      "The request could not be verified.": "无法验证此请求。",
      "Revogar o acesso de {name}?": "撤销 {name} 的访问权限？",
      "Utilizador criado.": "用户已创建。",
      "Dados actualizados.": "信息已更新。",
      "Registo eliminado.": "记录已删除。",
      "Consultar o painel": "查看仪表板",
      "Consultar facturas": "查看发票",
      "Gerir facturas": "管理发票",
      "Consultar clientes": "查看客户",
      "Gerir clientes": "管理客户",
      "Consultar empresas": "查看公司",
      "Gerir empresas": "管理公司",
      "Consultar produtos": "查看产品",
      "Gerir produtos": "管理产品",
      "Consultar pagamentos": "查看付款",
      "Gerir pagamentos": "管理付款",
      "Consultar subscrições": "查看订阅",
      "Gerir subscrições": "管理订阅",
      "Consultar logística": "查看物流",
      "Gerir logística": "管理物流",
      "Consultar AGT": "查看 AGT",
      "Gerir AGT": "管理 AGT",
      "Consultar relatórios": "查看报告",
      "Consultar workflows": "查看工作流",
      "Gerir workflows": "管理工作流",
      "Consultar utilizadores da empresa": "查看公司用户",
      "Gerir utilizadores da empresa": "管理公司用户",
      "Gerir perfis e permissões": "管理角色和权限",
      "Consultar utilizadores dos clientes": "查看客户用户",
      "Gerir utilizadores dos clientes": "管理客户用户",
      "Initial administrator setup is unavailable.": "初始管理员设置不可用。",
      "A iniciar sessão…": "正在登录…",
      "A criar administrador…": "正在创建管理员…",
      "Não foi possível contactar o servidor. Verifique a ligação e tente novamente.": "无法连接服务器。请检查网络连接并重试。",
      "Painel e opções": "仪表板和设置",
      "Facturação e pagamentos": "开票和付款",
      "Clientes e produtos": "客户和产品",
      "Empresa e utilizadores": "公司和用户",
      "Operações": "运营",
      "Relatórios e workflows": "报告和工作流",
      "Acessos do portal de clientes": "客户门户访问权限",
      "Outras permissões": "其他权限",
      "A carregar página…": "正在加载页面…",
      "Formato de exportação": "导出格式",
      "Intervalo personalizado": "自定义日期范围",
      "Intervalo de datas": "日期范围",
      "Data inicial": "开始日期",
      "Data final": "结束日期",
      "Aplicar": "应用",
      "Cancelar": "取消",
      "Hoje": "今天",
      "Período inválido.": "日期范围无效。",
      "Permissões de consulta": "查看权限",
      "Permissões de gestão": "管理权限",
      "Escolha cada permissão separadamente.": "分别选择每项权限。",
      "Seleccionar todas as permissões": "选择所有权限",
      "Detalhes do utilizador": "用户详情",
      "Consulte os dados e a função atribuída a este utilizador.": "查看该用户的详细信息和分配的角色。",
      "Master": "主管理员",
      "Administrator": "管理员",
      "{count} permissões": "{count} 项权限",
      "{count} utilizador(es) usam \"{name}\".": "{count} 位用户正在使用“{name}”。",
      "Consultar opções da aplicação": "查看应用设置",
      "A name, valid email, password of at least 8 characters, and access profile are required.": "必须提供姓名、有效电子邮件、至少 8 个字符的密码和访问角色。",
      "The user details, email, and access profile are invalid.": "用户信息、电子邮件或访问角色无效。",
      "The profile details and permission list are invalid.": "角色信息或权限列表无效。",
      "One or more permission codes are not recognized.": "一个或多个权限代码无法识别。",
      "The selected profile is not available for this company.": "所选角色不适用于此公司。",
      "The selected client is not available for this company.": "所选客户不属于此公司。",
      "Select a client and provide a name, valid email, and password of at least 8 characters.": "请选择客户并填写姓名、有效电子邮件和至少 8 个字符的密码。"
    }
  };
  const activityPageTranslations = {
    en: {
      "Notificações | Finora": "Notifications | Finora",
      "Histórico | Finora": "History | Finora",
      "Histórico": "History",
      "Modo de demonstração local — dados fictícios; as alterações não são guardadas.": "Local demo mode — fictional data; changes are not saved.",
      "Utilizador de demonstração": "Demo user",
      "Acompanhe as notificações da sua faturação na Finora.": "Keep track of your invoicing notifications in Finora.",
      "Consulte o histórico de actividade da sua empresa na Finora.": "Review your company's activity history in Finora.",
      "Acompanhe avisos importantes sobre facturas e pagamentos.": "Keep track of important invoice and payment notices.",
      "Em desenvolvimento": "In development",
      "Centro de notificações": "Notification center",
      "Filtrar notificações": "Filter notifications",
      "Todas": "All",
      "Não lidas": "Unread",
      "Lidas": "Read",
      "Marcar todas como lidas": "Mark all as read",
      "Factura próxima do vencimento": "Invoice due soon",
      "A factura INV-2026-1048 vence em breve. Reveja o estado do pagamento.": "Invoice INV-2026-1048 is due soon. Review its payment status.",
      "Pagamento registado": "Payment recorded",
      "Foi registado um pagamento para a factura INV-2026-1045.": "A payment was recorded for invoice INV-2026-1045.",
      "Resumo de pagamentos disponível": "Payment summary available",
      "O resumo semanal de pagamentos já pode ser consultado.": "The weekly payment summary is now available.",
      "Hoje, 09:42": "Today, 09:42",
      "Ontem, 15:18": "Yesterday, 15:18",
      "2 de Dezembro, 08:30": "December 2, 08:30",
      "Não lida": "Unread",
      "Lida": "Read",
      "Não existem notificações nesta categoria.": "There are no notifications in this category.",
      "Exemplos demonstrativos. A ligação às notificações reais será adicionada numa próxima etapa.": "Sample notifications. Integration with real notifications will be added in a later step.",
      "Histórico de actividade": "Activity history",
      "Consulte as alterações e actividades registadas para a sua empresa.": "Review changes and activities recorded for your company.",
      "Histórico da actividade da empresa": "Company activity history",
      "Dados de demonstração — não correspondem a actividade real.": "Demo data — this does not represent real activity.",
      "São registadas alterações suportadas pela aplicação e actividades de workflow. O histórico começa nesta versão; eventos anteriores e operações ainda não ligadas ao servidor não são reconstruídos. Guardamos metadados, nunca conteúdo dos registos ou credenciais.": "Changes supported by the application and workflow activities are recorded. History starts with this version; earlier events and operations not yet connected to the server are not reconstructed. We store metadata, never record contents or credentials.",
      "Pesquisar por utilizador ou actividade": "Search by user or activity",
      "Pesquisar histórico": "Search history",
      "A carregar histórico…": "Loading history…",
      "Ainda não existem actividades registadas.": "No activity has been recorded yet.",
      "Não foram encontrados resultados.": "No results found.",
      "Carregar mais": "Load more",
      "Tentar novamente": "Try again",
      "Utilizador removido": "Removed user",
      "Registo criado": "Record created",
      "Registo actualizado": "Record updated",
      "Registo eliminado": "Record deleted",
      "Workflow criado": "Workflow created",
      "Workflow actualizado": "Workflow updated",
      "Workflow activado": "Workflow activated",
      "Workflow pausado": "Workflow paused",
      "Workflow eliminado": "Workflow deleted",
      "Workflow testado": "Workflow tested",
      "Workflow executado": "Workflow run",
      "Tarefa de workflow concluída": "Workflow task completed",
      "Empresa": "Company",
      "Cliente": "Client",
      "Produto": "Product",
      "Factura": "Invoice",
      "Perfil de acesso": "Access profile",
      "Utilizador de cliente": "Client user",
      "Tarefa de workflow": "Workflow task"
    },
    fr: {
      "Notificações | Finora": "Notifications | Finora",
      "Histórico | Finora": "Historique | Finora",
      "Histórico": "Historique",
      "Modo de demonstração local — dados fictícios; as alterações não são guardadas.": "Mode démo local — données fictives ; les modifications ne sont pas enregistrées.",
      "Utilizador de demonstração": "Utilisateur de démonstration",
      "Acompanhe as notificações da sua faturação na Finora.": "Suivez les notifications de facturation de votre entreprise dans Finora.",
      "Consulte o histórico de actividade da sua empresa na Finora.": "Consultez l'historique des activités de votre entreprise dans Finora.",
      "Acompanhe avisos importantes sobre facturas e pagamentos.": "Suivez les avis importants concernant les factures et les paiements.",
      "Em desenvolvimento": "En cours de développement",
      "Centro de notificações": "Centre de notifications",
      "Filtrar notificações": "Filtrer les notifications",
      "Todas": "Toutes",
      "Não lidas": "Non lues",
      "Lidas": "Lues",
      "Marcar todas como lidas": "Tout marquer comme lu",
      "Factura próxima do vencimento": "Facture bientôt à échéance",
      "A factura INV-2026-1048 vence em breve. Reveja o estado do pagamento.": "La facture INV-2026-1048 arrive bientôt à échéance. Vérifiez son état de paiement.",
      "Pagamento registado": "Paiement enregistré",
      "Foi registado um pagamento para a factura INV-2026-1045.": "Un paiement a été enregistré pour la facture INV-2026-1045.",
      "Resumo de pagamentos disponível": "Récapitulatif des paiements disponible",
      "O resumo semanal de pagamentos já pode ser consultado.": "Le récapitulatif hebdomadaire des paiements est disponible.",
      "Hoje, 09:42": "Aujourd'hui à 09:42",
      "Ontem, 15:18": "Hier à 15:18",
      "2 de Dezembro, 08:30": "2 décembre, 08:30",
      "Não lida": "Non lue",
      "Lida": "Lue",
      "Não existem notificações nesta categoria.": "Aucune notification dans cette catégorie.",
      "Exemplos demonstrativos. A ligação às notificações reais será adicionada numa próxima etapa.": "Exemples de démonstration. La connexion aux notifications réelles sera ajoutée ultérieurement.",
      "Histórico de actividade": "Historique des activités",
      "Consulte as alterações e actividades registadas para a sua empresa.": "Consultez les modifications et activités enregistrées pour votre entreprise.",
      "Histórico da actividade da empresa": "Historique des activités de l'entreprise",
      "Dados de demonstração — não correspondem a actividade real.": "Données de démonstration — elles ne correspondent pas à une activité réelle.",
      "São registadas alterações suportadas pela aplicação e actividades de workflow. O histórico começa nesta versão; eventos anteriores e operações ainda não ligadas ao servidor não são reconstruídos. Guardamos metadados, nunca conteúdo dos registos ou credenciais.": "Les modifications prises en charge par l'application et les activités des flux de travail sont enregistrées. L'historique commence avec cette version ; les événements antérieurs et les opérations non encore connectées au serveur ne sont pas reconstitués. Seules les métadonnées sont conservées, jamais le contenu des enregistrements ni les identifiants.",
      "Pesquisar por utilizador ou actividade": "Rechercher par utilisateur ou activité",
      "Pesquisar histórico": "Rechercher dans l'historique",
      "A carregar histórico…": "Chargement de l'historique…",
      "Ainda não existem actividades registadas.": "Aucune activité n'a encore été enregistrée.",
      "Não foram encontrados resultados.": "Aucun résultat trouvé.",
      "Carregar mais": "Charger plus",
      "Tentar novamente": "Réessayer",
      "Utilizador removido": "Utilisateur supprimé",
      "Registo criado": "Enregistrement créé",
      "Registo actualizado": "Enregistrement mis à jour",
      "Registo eliminado": "Enregistrement supprimé",
      "Workflow criado": "Flux de travail créé",
      "Workflow actualizado": "Flux de travail mis à jour",
      "Workflow activado": "Flux de travail activé",
      "Workflow pausado": "Flux de travail suspendu",
      "Workflow eliminado": "Flux de travail supprimé",
      "Workflow testado": "Flux de travail testé",
      "Workflow executado": "Flux de travail exécuté",
      "Tarefa de workflow concluída": "Tâche du flux de travail terminée",
      "Empresa": "Entreprise",
      "Cliente": "Client",
      "Produto": "Produit",
      "Factura": "Facture",
      "Perfil de acesso": "Profil d'accès",
      "Utilizador de cliente": "Utilisateur client",
      "Tarefa de workflow": "Tâche du flux de travail"
    },
    "zh-CN": {
      "Notificações | Finora": "通知 | Finora",
      "Histórico | Finora": "历史记录 | Finora",
      "Histórico": "历史记录",
      "Modo de demonstração local — dados fictícios; as alterações não são guardadas.": "本地演示模式 — 数据为虚构数据；更改不会保存。",
      "Utilizador de demonstração": "演示用户",
      "Acompanhe as notificações da sua faturação na Finora.": "在 Finora 中查看您的开票通知。",
      "Consulte o histórico de actividade da sua empresa na Finora.": "在 Finora 中查看您公司的活动历史。",
      "Acompanhe avisos importantes sobre facturas e pagamentos.": "查看有关发票和付款的重要提醒。",
      "Em desenvolvimento": "开发中",
      "Centro de notificações": "通知中心",
      "Filtrar notificações": "筛选通知",
      "Todas": "全部",
      "Não lidas": "未读",
      "Lidas": "已读",
      "Marcar todas como lidas": "全部标记为已读",
      "Factura próxima do vencimento": "发票即将到期",
      "A factura INV-2026-1048 vence em breve. Reveja o estado do pagamento.": "发票 INV-2026-1048 即将到期，请查看付款状态。",
      "Pagamento registado": "付款已登记",
      "Foi registado um pagamento para a factura INV-2026-1045.": "发票 INV-2026-1045 的付款已登记。",
      "Resumo de pagamentos disponível": "付款汇总已生成",
      "O resumo semanal de pagamentos já pode ser consultado.": "每周付款汇总现已可查看。",
      "Hoje, 09:42": "今天 09:42",
      "Ontem, 15:18": "昨天 15:18",
      "2 de Dezembro, 08:30": "12月2日 08:30",
      "Não lida": "未读",
      "Lida": "已读",
      "Não existem notificações nesta categoria.": "此类别中没有通知。",
      "Exemplos demonstrativos. A ligação às notificações reais será adicionada numa próxima etapa.": "此处为示例通知，后续将接入真实通知。",
      "Histórico de actividade": "活动历史",
      "Consulte as alterações e actividades registadas para a sua empresa.": "查看为您的公司记录的更改和活动。",
      "Histórico da actividade da empresa": "公司活动历史",
      "Dados de demonstração — não correspondem a actividade real.": "演示数据 — 不代表真实活动。",
      "São registadas alterações suportadas pela aplicação e actividades de workflow. O histórico começa nesta versão; eventos anteriores e operações ainda não ligadas ao servidor não são reconstruídos. Guardamos metadados, nunca conteúdo dos registos ou credenciais.": "系统会记录应用支持的更改和工作流活动。历史记录从此版本开始；不会重建此前的事件或尚未连接到服务器的操作。我们仅保存元数据，不保存记录内容或凭据。",
      "Pesquisar por utilizador ou actividade": "按用户或活动搜索",
      "Pesquisar histórico": "搜索历史记录",
      "A carregar histórico…": "正在加载历史记录…",
      "Ainda não existem actividades registadas.": "尚无活动记录。",
      "Não foram encontrados resultados.": "未找到结果。",
      "Carregar mais": "加载更多",
      "Tentar novamente": "重试",
      "Utilizador removido": "已删除的用户",
      "Registo criado": "记录已创建",
      "Registo actualizado": "记录已更新",
      "Registo eliminado": "记录已删除",
      "Workflow criado": "工作流已创建",
      "Workflow actualizado": "工作流已更新",
      "Workflow activado": "工作流已启用",
      "Workflow pausado": "工作流已暂停",
      "Workflow eliminado": "工作流已删除",
      "Workflow testado": "工作流已测试",
      "Workflow executado": "工作流已运行",
      "Tarefa de workflow concluída": "工作流任务已完成",
      "Empresa": "公司",
      "Cliente": "客户",
      "Produto": "产品",
      "Factura": "发票",
      "Perfil de acesso": "访问角色",
      "Utilizador de cliente": "客户用户",
      "Tarefa de workflow": "工作流任务"
    }
  };
  Object.assign(translations.en, runtimeTranslations.en);
  Object.assign(translations.fr, runtimeTranslations.fr);
  Object.assign(translations["zh-CN"], runtimeTranslations["zh-CN"]);
  Object.assign(translations.en, activityPageTranslations.en);
  Object.assign(translations.fr, activityPageTranslations.fr);
  Object.assign(translations["zh-CN"], activityPageTranslations["zh-CN"]);

  const localeNames = {
    "pt-AO": "Português",
    en: "English",
    fr: "Français",
    "zh-CN": "中文",
  };
  const pageLanguages = { "pt-AO": "pt-AO", en: "en", fr: "fr", "zh-CN": "zh-CN" };
  let language = languages.includes(localStorage.getItem(storageKeys.language))
    ? localStorage.getItem(storageKeys.language)
    : "pt-AO";
  const theme = localStorage.getItem(storageKeys.theme) === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = pageLanguages[language];
  const originalPageTitle = document.title;
  const originalTextNodes = new WeakMap();
  const originalPhraseContents = new WeakMap();
  const originalAttributeValues = new WeakMap();
  let translationObserver;

  function matchTemplate(value, template) {
    const placeholders = [...template.matchAll(/\{([a-zA-Z]+)\}/g)];
    if (placeholders.length === 0) return null;

    let pattern = "^";
    let sourceOffset = 0;
    placeholders.forEach((placeholder) => {
      const literal = template.slice(sourceOffset, placeholder.index);
      pattern += literal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(.+?)";
      sourceOffset = placeholder.index + placeholder[0].length;
    });
    pattern += template.slice(sourceOffset).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$";

    const match = value.match(new RegExp(pattern));
    if (!match) return null;
    return new Map(placeholders.map((placeholder, index) => [placeholder[1], match[index + 1]]));
  }

  function fillTemplate(template, values) {
    return template.replace(/\{([a-zA-Z]+)\}/g, (placeholder, key) =>
      values.has(key) ? values.get(key) : placeholder,
    );
  }

  function translateValue(value, dictionary) {
    if (dictionary[value]) return dictionary[value];

    for (const [source, target] of Object.entries(dictionary)) {
      const values = matchTemplate(value, source);
      if (values) return fillTemplate(target, values);
    }

    return null;
  }

  function getSourceValue(value) {
    const dictionary = translations[language] || {};
    for (const [source, target] of Object.entries(dictionary)) {
      if (target === value) return source;
      const values = matchTemplate(value, target);
      if (values) return fillTemplate(source, values);
    }

    return value;
  }

  window.finoraTranslate = (value) => translateValue(value, translations[language] || {}) || value;

  function translate(languageCode) {
    const dictionary = translations[languageCode] || {};
    language = languageCode;
    document.documentElement.lang = pageLanguages[languageCode];
    translateSubtree(document.body, dictionary);
    const description = document.querySelector('meta[name="description"]');
    if (description) translateAttributes(description, dictionary);
    document.title = translateValue(originalPageTitle, dictionary) || originalPageTitle;
    if (!translationObserver) {
      translationObserver = new MutationObserver((records) => {
        const activeDictionary = translations[language] || {};
        for (const record of records) {
          if (record.type === "characterData") translateSubtree(record.target, activeDictionary);
          for (const addedNode of record.addedNodes) translateSubtree(addedNode, activeDictionary);
        }
      });
      translationObserver.observe(document.body, { childList: true, characterData: true, subtree: true });
    }
  }

  function translateSubtree(root, dictionary) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root, dictionary);
      return;
    }
    const simpleTextTags = "p,h1,h2,h3,h4,li,th,td,dt,dd,option";
    const phraseElements = [];
    if (root.nodeType === Node.ELEMENT_NODE && root.matches(simpleTextTags)) phraseElements.push(root);
    if (root.querySelectorAll) phraseElements.push(...root.querySelectorAll(simpleTextTags));
    for (const element of phraseElements) {
      if (![...element.childNodes].every((child) =>
        child.nodeType === Node.TEXT_NODE || (child.nodeType === Node.ELEMENT_NODE && child.tagName === "BR"),
      )) continue;
      const source = getPhraseSource(element);
      const original = source.text.replace(/\s+/g, " ").trim();
      const translated = translateValue(original, dictionary);
      if (translated && translated !== original) {
        const textNode = document.createTextNode(translated);
        originalTextNodes.set(textNode, { source: original, rendered: translated });
        element.replaceChildren(textNode);
      } else {
        const restoredNodes = source.nodes.map((node) => {
          const restored = node.cloneNode(true);
          if (node.nodeType === Node.TEXT_NODE) {
            const text = node.nodeValue;
            originalTextNodes.set(restored, { source: text, rendered: text });
          }
          return restored;
        });
        element.replaceChildren(...restoredNodes);
      }
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      translateTextNode(node, dictionary);
    }
    phraseElements.forEach((element) => {
      const source = originalPhraseContents.get(element);
      if (source) source.lastRenderedText = element.textContent;
    });

    if (root.nodeType === Node.ELEMENT_NODE && root.matches("[placeholder], [aria-label], [title], meta[name='description']")) {
      translateAttributes(root, dictionary);
    }
    if (root.querySelectorAll) {
      for (const element of root.querySelectorAll("[placeholder], [aria-label], [title], meta[name='description']")) {
        translateAttributes(element, dictionary);
      }
    }
  }

  function getPhraseSource(element) {
    const currentText = element.textContent;
    const cached = originalPhraseContents.get(element);
    if (cached?.lastRenderedText === currentText) return cached;

    const nodes = [...element.childNodes].map((node) => node.cloneNode(true));
    nodes.forEach((node, index) => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const liveNode = element.childNodes[index];
      const sourceText = getTextSource(liveNode);
      node.nodeValue = sourceText;
      originalTextNodes.set(node, { source: sourceText, rendered: sourceText });
    });

    const source = {
      nodes,
      text: nodes.map((node) => node.textContent).join(""),
      lastRenderedText: currentText,
    };
    originalPhraseContents.set(element, source);
    return source;
  }

  function translateTextNode(node, dictionary) {
    const currentText = node.nodeValue;
    const sourceText = getTextSource(node);
    const trimmed = sourceText.trim();
    const translated = trimmed && translateValue(trimmed, dictionary);
    const nextText = translated ? sourceText.replace(trimmed, translated) : sourceText;
    originalTextNodes.set(node, { source: sourceText, rendered: nextText });
    if (currentText !== nextText) node.nodeValue = nextText;
  }

  function getTextSource(node) {
    const cached = originalTextNodes.get(node);
    return cached?.rendered === node.nodeValue
      ? cached.source
      : getSourceValue(node.nodeValue);
  }

  function translateAttributes(element, dictionary) {
    let originalValues = originalAttributeValues.get(element);
    if (!originalValues) {
      originalValues = new Map();
      originalAttributeValues.set(element, originalValues);
    }
    const attributes = element.matches("meta[name='description']")
      ? ["placeholder", "aria-label", "title", "content"]
      : ["placeholder", "aria-label", "title"];
    for (const attribute of attributes) {
      const currentValue = element.getAttribute(attribute);
      if (currentValue === null) continue;
      const cached = originalValues.get(attribute);
      const sourceValue = cached?.rendered === currentValue
        ? cached.source
        : getSourceValue(currentValue);
      const translated = translateValue(sourceValue, dictionary);
      const nextValue = translated || sourceValue;
      originalValues.set(attribute, { source: sourceValue, rendered: nextValue });
      if (currentValue !== nextValue) element.setAttribute(attribute, nextValue);
    }
  }

  function makeControls(includeAccountControls) {
    const controlBar = document.createElement("div");
    controlBar.className = "finora-controls";
    controlBar.innerHTML = `
      ${includeAccountControls ? `<div class="finora-control-anchor">
        <button class="finora-control-button finora-bell" type="button" aria-label="Notificações" aria-expanded="false" aria-controls="finoraNotifications">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
          <span class="finora-notification-dot" hidden></span>
        </button>
        <section class="finora-popover finora-notifications" id="finoraNotifications" role="dialog" aria-label="Notificações" hidden>
          <h2 data-control-label="notifications">Notificações</h2>
          <div class="finora-notification-list"><p class="finora-empty">Não existem notificações novas.</p></div>
          <a class="finora-notifications-link" href="${new URL("../Admin/Faturacao/notifications.html", controlsScriptUrl).href}">Ver todas as notificações</a>
        </section>
      </div>` : ""}
      <button class="finora-control-button finora-theme" type="button" aria-label="Tema escuro" title="Tema escuro">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.6A8.5 8.5 0 0 1 8.4 3.8 8.5 8.5 0 1 0 20.2 15.6Z" /></svg>
      </button>
      <label class="finora-language-label">
        <span class="visually-hidden">Idioma</span>
        <select class="finora-language" aria-label="Seleccionar idioma">
          ${languages.map((code) => `<option value="${code}">${localeNames[code]}</option>`).join("")}
        </select>
      </label>
      ${includeAccountControls ? `<span class="finora-divider" aria-hidden="true"></span>
      <div class="finora-control-anchor">
        <button class="finora-control-button finora-user" type="button" aria-label="Perfil do utilizador" aria-expanded="false" aria-controls="finoraUserMenu">?</button>
        <section class="finora-popover finora-user-menu" id="finoraUserMenu" role="menu" aria-label="Perfil" hidden>
          <a class="finora-user-card" role="menuitem" href="#">
            <span class="finora-user-avatar">?</span>
            <span class="finora-user-heading"><strong></strong><span></span><span></span></span>
            <span class="finora-user-card-action" aria-hidden="true">›</span>
          </a>
          <a class="finora-menu-action finora-logout" role="menuitem">Terminar sessão</a>
        </section>
      </div>` : ""}`;
    return controlBar;
  }

  function installControls() {
    installPageTransitionLoader();
    installExportFormats();
    installDateRangePickers();

    const appContent = document.querySelector(
      ".dashboard-shell .page-content, .client-portal-shell .page-content",
    );
    if (appContent && !appContent.parentElement.querySelector(".app-footer")) {
      const footer = document.createElement("footer");
      footer.className = "app-footer";
      footer.textContent = "Finora version 1.0.1 - Make Labs";
      appContent.insertAdjacentElement("afterend", footer);
    }

    const topbar = document.querySelector(".dashboard-shell .topbar");
    const loginPage = document.querySelector(".login-layout");
    const angularApp = document.querySelector("app-root");
    const host = topbar || loginPage || angularApp;
    if (!host) return;

    const controlBar = makeControls(Boolean(topbar));
    if (window.finoraAuth?.isDemo) {
      controlBar.querySelector(".finora-user")?.remove();
      controlBar.querySelector(".finora-user-menu")?.remove();
      controlBar.querySelector(".finora-divider")?.remove();
    }
    if (topbar) {
      topbar.querySelectorAll(".notification-button, .top-avatar, .topbar-divider").forEach((el) => el.remove());
      topbar.append(controlBar);
    } else {
      controlBar.classList.add("finora-floating-controls");
      document.body.append(controlBar);
    }

    const logoutUrl = new URL("../Login/login.html", controlsScriptUrl);
    const logoutLink = controlBar.querySelector(".finora-logout");
    if (logoutLink) {
      logoutLink.href = logoutUrl.href;
      logoutLink.addEventListener("click", (event) => {
        event.preventDefault();
        if (logoutLink.getAttribute("aria-disabled") === "true") return;
        if (!window.finoraAuth?.logout) {
          const error = new Error("Não foi possível terminar sessão.");
          console.error(error);
          window.alert(window.finoraTranslate?.(error.message) || error.message);
          return;
        }
        const transitionLoader = document.querySelector(".page-transition-loader");
        logoutLink.setAttribute("aria-disabled", "true");
        transitionLoader?.classList.add("is-visible");
        window.finoraAuth.logout().catch((error) => {
          logoutLink.removeAttribute("aria-disabled");
          transitionLoader?.classList.remove("is-visible");
          console.error("Finora logout failed.", error);
          window.alert(window.finoraTranslate?.(error.message) || error.message);
        });
      });
    }
    controlBar.querySelector(".finora-language").value = language;

    const themeButton = controlBar.querySelector(".finora-theme");
    const setThemeLabel = () => {
      const sourceLabel = document.documentElement.dataset.theme === "dark" ? "Tema claro" : "Tema escuro";
      const label = translations[controlBar.querySelector(".finora-language").value]?.[sourceLabel] ?? sourceLabel;
      themeButton.setAttribute("aria-label", label);
      themeButton.title = label;
    };
    setThemeLabel();

    themeButton.addEventListener("click", () => {
      const root = document.documentElement;
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      localStorage.setItem(storageKeys.theme, nextTheme);
      setThemeLabel();
    });

    controlBar.querySelector(".finora-language").addEventListener("change", (event) => {
      language = event.currentTarget.value;
      localStorage.setItem(storageKeys.language, language);
      translate(language);
      setThemeLabel();
      document.dispatchEvent(new CustomEvent("finora:languagechange", { detail: { language } }));
    });

    const bell = controlBar.querySelector(".finora-bell");
    const notifications = controlBar.querySelector(".finora-notifications");
    const userButton = controlBar.querySelector(".finora-user");
    const userMenu = controlBar.querySelector(".finora-user-menu");
    const closeMenus = () => {
      if (notifications) notifications.hidden = true;
      if (userMenu) userMenu.hidden = true;
      bell?.setAttribute("aria-expanded", "false");
      userButton?.setAttribute("aria-expanded", "false");
    };
    const toggleMenu = (button, menu, otherMenu) => {
      const opening = menu.hidden;
      closeMenus();
      menu.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
      if (otherMenu) otherMenu.hidden = true;
    };

    bell?.addEventListener("click", () => toggleMenu(bell, notifications, userMenu));
    userButton?.addEventListener("click", () => toggleMenu(userButton, userMenu, notifications));
    document.addEventListener("click", (event) => {
      if (!controlBar.contains(event.target)) closeMenus();
      const profileActions = event.target.closest(".user-profile > button");
      if (profileActions) {
        userButton.click();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenus();
    });

    window.finoraAuth?.ready.then((user) => {
      if (!user || !userButton) return;
      const initials = user.fullName.trim().split(/\s+/).slice(0, 2)
        .map((part) => part[0] || "").join("").toLocaleUpperCase();
      const userCard = controlBar.querySelector(".finora-user-card");
      userButton.textContent = initials;
      userButton.setAttribute("aria-label", `Perfil de ${user.fullName}`);
      const userControlUrl = new URL(
        user.clientId
          ? "../Admin/Faturacao/client-portal.html"
          : "../Admin/utilizadores.html",
        controlsScriptUrl,
      );
      if (!user.clientId) userControlUrl.searchParams.set("userId", String(user.id));
      userCard.href = userControlUrl.href;
      userCard.querySelector(".finora-user-avatar").textContent = initials;
      userCard.querySelector(".finora-user-heading strong").textContent = user.fullName;
      userCard.querySelector(".finora-user-heading span:nth-child(2)").textContent =
        user.profileName || (user.clientId ? "Cliente" : "Utilizador");
      userCard.querySelector(".finora-user-heading span:nth-child(3)").textContent = user.email;
    });

    if (topbar && !window.finoraAuth?.isDemo && !window.finoraAuth?.isDemoUnavailable) {
      loadNotifications(controlBar);
    }
    translate(language);
  }

  function installExportFormats() {
    const formatKey = "finora.export-format";
    const exportButtons = document.querySelectorAll(".heading-actions > button[id^='export']");
    exportButtons.forEach((button) => {
      let select = button.parentElement.querySelector("select.export-format");
      if (!select) {
        const label = document.createElement("label");
        label.className = "finora-export-format-label";
        const accessibleName = document.createElement("span");
        accessibleName.className = "visually-hidden";
        accessibleName.textContent = "Formato de exportação";
        select = document.createElement("select");
        select.className = "export-format";
        select.setAttribute("aria-label", "Formato de exportação");
        select.append(
          new Option("CSV", "csv"),
          new Option("Excel (.xls)", "excel"),
        );
        label.append(accessibleName, select);
        button.insertAdjacentElement("afterend", label);
      }

      select.classList.add("finora-export-format");
      if (["csv", "excel"].includes(localStorage.getItem(formatKey))) {
        select.value = localStorage.getItem(formatKey);
      }
      select.addEventListener("change", () => {
        localStorage.setItem(formatKey, select.value);
      });
    });

    window.finoraExportRows = ({ rows, fileName, sheetName, format }) => {
      if (!Array.isArray(rows) || rows.some((row) => !Array.isArray(row))) {
        throw new TypeError("Export rows must be an array of row arrays.");
      }

      const excel = format === "excel";
      const safeSheetName = String(sheetName || "Finora")
        .replace(/[\\\/?*:\[\]]/g, "_")
        .slice(0, 31) || "Finora";
      const escapeXml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character]);
      const content = excel
        ? `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="${escapeXml(safeSheetName)}"><Table>
  ${rows.map((row) => `<Row>${row.map((value) => `<Cell><Data ss:Type="String">${escapeXml(value)}</Data></Cell>`).join("")}</Row>`).join("\n  ")}
 </Table></Worksheet>
</Workbook>`
        : rows.map((row) =>
          row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","),
        ).join("\r\n");
      const fileExtension = excel ? "xls" : "csv";
      const mimeType = excel
        ? "application/vnd.ms-excel;charset=utf-8"
        : "text/csv;charset=utf-8";
      const downloadUrl = URL.createObjectURL(new Blob(
        [excel ? content : `\uFEFF${content}`],
        { type: mimeType },
      ));
      const downloadLink = document.createElement("a");
      downloadLink.href = downloadUrl;
      downloadLink.download = `${fileName}.${fileExtension}`;
      downloadLink.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    };

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest(".heading-actions > #exportClients");
      if (!button) return;

      const table = button.closest("main")?.querySelector("table");
      const header = table?.querySelector("thead tr");
      if (!table || !header) {
        console.error(`Export table not found for ${button.id}.`);
        return;
      }

      const columns = [...header.cells]
        .map((cell, index) => ({ index, name: cell.textContent.trim() }))
        .filter(({ name, index }) => name && !header.cells[index].querySelector('input[type="checkbox"]')
          && !["accao", "accoes", "acao", "acoes", "action", "actions"]
            .includes(name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()));
      const rows = [
        columns.map(({ name }) => name),
        ...[...table.tBodies].flatMap((body) => [...body.rows])
          .filter((row) => !row.hidden)
          .map((row) => columns.map(({ index }) => {
            const cell = row.cells[index];
            const identity = cell?.querySelector(".client-cell");
            const details = identity?.querySelector(":scope > span");
            const name = details && [...details.childNodes]
              .find((node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
            return (name?.nodeValue || cell?.textContent || "").replace(/\s+/g, " ").trim();
          })),
      ];
      const select = button.parentElement.querySelector("select.export-format");
      event.preventDefault();
      event.stopImmediatePropagation();
      window.finoraExportRows({
        rows,
        fileName: "finora-clientes",
        sheetName: "Clientes",
        format: select?.value || "csv",
      });
    }, true);
  }

  function installDateRangePickers() {
    const today = new Date();
    const monthNumbers = {
      jan: 1, january: 1, janeiro: 1, janv: 1, janvier: 1,
      fev: 2, fevereiro: 2, feb: 2, february: 2, "févr": 2, "février": 2,
      mar: 3, março: 3, march: 3, mars: 3,
      abr: 4, abril: 4, apr: 4, april: 4, avr: 4, avril: 4,
      mai: 5, maio: 5, may: 5,
      jun: 6, junho: 6, june: 6, juin: 6,
      jul: 7, julho: 7, july: 7, juil: 7, juillet: 7,
      ago: 8, agosto: 8, aug: 8, august: 8, "août": 8,
      set: 9, setembro: 9, sep: 9, september: 9, sept: 9, septembre: 9,
      out: 10, outubro: 10, oct: 10, october: 10, octobre: 10,
      nov: 11, novembro: 11, november: 11, novembre: 11,
      dez: 12, dezembro: 12, dec: 12, december: 12, "déc": 12, "décembre": 12,
    };
    window.finoraParseLocalizedDate = (value) => {
      const text = String(value).trim();
      const isoDate = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      let year;
      let month;
      let day;
      if (isoDate) {
        [, year, month, day] = isoDate;
      } else {
        const monthFirst = text.match(/^([^\d\s]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/);
        const dayFirst = text.match(/^(\d{1,2})\s+([^\d\s]+)\.?,?\s+(\d{4})$/);
        if (monthFirst) {
          [, month, day, year] = monthFirst;
          month = monthNumbers[month.toLocaleLowerCase().replace(/\.$/, "")];
        } else if (dayFirst) {
          [, day, month, year] = dayFirst;
          month = monthNumbers[month.toLocaleLowerCase().replace(/\.$/, "")];
        } else {
          return null;
        }
      }
      const parsed = new Date(Number(year), Number(month) - 1, Number(day));
      if (parsed.getFullYear() !== Number(year)
        || parsed.getMonth() + 1 !== Number(month)
        || parsed.getDate() !== Number(day)) return null;
      return [
        String(parsed.getFullYear()),
        String(parsed.getMonth() + 1).padStart(2, "0"),
        String(parsed.getDate()).padStart(2, "0"),
      ].join("-");
    };
    const toInputValue = (date) => [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
    const isValidDate = (value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const [year, month, day] = value.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
    };
    const todayValue = toInputValue(today);
    const currentMonthStart = toInputValue(new Date(today.getFullYear(), today.getMonth(), 1));
    const storedRange = localStorage.getItem("finora.report-period")?.split("|") ?? [];
    let range = isValidDate(storedRange[0] || "")
      && isValidDate(storedRange[1] || "")
      && storedRange[0] <= storedRange[1]
      ? { start: storedRange[0], end: storedRange[1] }
      : { start: currentMonthStart, end: todayValue };

    const formatDate = (value) => {
      const [year, month, day] = value.split("-").map(Number);
      return new Intl.DateTimeFormat(document.documentElement.lang || "pt-AO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(year, month - 1, day));
    };

    document.querySelectorAll(".period-toolbar .date-button").forEach((button, index) => {
      const toolbar = button.closest(".period-toolbar");
      if (!toolbar || button.dataset.finoraDatePicker === "true") return;
      button.dataset.finoraDatePicker = "true";

      const labelNode = [...button.childNodes].find((node) =>
        node.nodeType === Node.TEXT_NODE && node.nodeValue.trim(),
      );
      const buttonLabel = document.createElement("span");
      buttonLabel.className = "finora-date-button-label";
      buttonLabel.textContent = labelNode?.nodeValue.trim() || "Este mês";
      labelNode?.replaceWith(buttonLabel);

      const wrapper = document.createElement("div");
      wrapper.className = "finora-date-picker";
      button.parentElement.insertBefore(wrapper, button);
      wrapper.append(button);

      const popover = document.createElement("div");
      popover.className = "finora-date-popover";
      popover.id = `finoraDatePicker${index}`;
      popover.hidden = true;
      popover.setAttribute("role", "dialog");
      popover.setAttribute("aria-label", "Intervalo de datas");

      const currentDate = document.createElement("p");
      currentDate.className = "finora-date-current";
      const rangeSummary = document.createElement("p");
      rangeSummary.className = "finora-date-range-summary";
      const fields = document.createElement("div");
      fields.className = "finora-date-fields";
      const startLabel = document.createElement("label");
      const startText = document.createElement("span");
      startText.textContent = "Data inicial";
      const startInput = document.createElement("input");
      startInput.type = "date";
      startInput.value = range.start;
      startInput.setAttribute("aria-label", "Data inicial");
      startLabel.append(startText, startInput);
      const endLabel = document.createElement("label");
      const endText = document.createElement("span");
      endText.textContent = "Data final";
      const endInput = document.createElement("input");
      endInput.type = "date";
      endInput.value = range.end;
      endInput.setAttribute("aria-label", "Data final");
      endLabel.append(endText, endInput);
      fields.append(startLabel, endLabel);

      const error = document.createElement("p");
      error.className = "finora-date-error";
      error.setAttribute("aria-live", "polite");
      const actions = document.createElement("div");
      actions.className = "finora-date-actions";
      const cancel = document.createElement("button");
      cancel.className = "button button-secondary";
      cancel.type = "button";
      cancel.textContent = "Cancelar";
      const apply = document.createElement("button");
      apply.className = "button button-primary";
      apply.type = "button";
      apply.textContent = "Aplicar";
      actions.append(cancel, apply);
      popover.append(currentDate, rangeSummary, fields, error, actions);
      wrapper.append(popover);
      button.setAttribute("aria-controls", popover.id);
      button.setAttribute("aria-expanded", "false");

      const closePopover = () => {
        popover.hidden = true;
        button.setAttribute("aria-expanded", "false");
      };
      const updateDisplay = () => {
        const monthTitle = range.start === currentMonthStart && range.end === todayValue
          ? "Este mês"
          : "Intervalo personalizado";
        const translatedTitle = window.finoraTranslate(monthTitle);
        const formattedRange = `${formatDate(range.start)} – ${formatDate(range.end)}`;
        buttonLabel.textContent = translatedTitle;
        toolbar.querySelector("p strong").textContent = translatedTitle;
        const dateLabel = toolbar.querySelector("p span");
        if (dateLabel) dateLabel.textContent = formattedRange;
        currentDate.textContent = `${window.finoraTranslate("Hoje")}: ${formatDate(todayValue)}`;
        rangeSummary.textContent = formattedRange;
      };
      const syncInputConstraints = () => {
        startInput.max = endInput.value;
        endInput.min = startInput.value;
        error.textContent = "";
      };
      const openPopover = () => {
        startInput.value = range.start;
        endInput.value = range.end;
        syncInputConstraints();
        updateDisplay();
        popover.hidden = false;
        button.setAttribute("aria-expanded", "true");
      };
      const dispatchRangeChange = () => {
        document.dispatchEvent(new CustomEvent("finora:daterangechange", {
          detail: { startDate: range.start, endDate: range.end },
        }));
      };

      button.addEventListener("click", () => {
        if (popover.hidden) openPopover();
        else closePopover();
      });
      startInput.addEventListener("change", syncInputConstraints);
      endInput.addEventListener("change", syncInputConstraints);
      cancel.addEventListener("click", closePopover);
      apply.addEventListener("click", () => {
        if (!isValidDate(startInput.value) || !isValidDate(endInput.value)
          || startInput.value > endInput.value) {
          error.textContent = window.finoraTranslate("Período inválido.");
          return;
        }
        range = { start: startInput.value, end: endInput.value };
        localStorage.setItem("finora.report-period", `${range.start}|${range.end}`);
        updateDisplay();
        closePopover();
        document.dispatchEvent(new CustomEvent("finora:daterangechange", {
          detail: { startDate: range.start, endDate: range.end },
        }));
      });
      document.addEventListener("click", (event) => {
        if (!wrapper.contains(event.target)) closePopover();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !popover.hidden) {
          closePopover();
          button.focus();
        }
      });
      document.addEventListener("finora:languagechange", updateDisplay);
      window.addEventListener("pageshow", dispatchRangeChange);
      updateDisplay();
    });
  }

  function installPageTransitionLoader() {
    const loader = document.createElement("div");
    loader.className = "page-transition-loader";
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-live", "polite");
    loader.setAttribute("aria-atomic", "true");
    const spinner = document.createElement("span");
    spinner.className = "page-transition-spinner";
    spinner.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "page-transition-label";
    label.textContent = translations[language]?.["A carregar página…"] ?? "A carregar página…";
    loader.append(spinner, label);
    document.body.append(loader);

    let navigationPending = false;
    const showLoader = () => {
      navigationPending = true;
      loader.classList.add("is-visible");
    };
    const hideLoader = () => {
      navigationPending = false;
      loader.classList.remove("is-visible");
    };
    const beginNavigation = (navigate) => {
      if (navigationPending) return;
      navigationPending = true;
      sessionStorage.setItem(transitionStorageKey, window.location.origin);
      loader.classList.add("is-visible");
      navigate();
    };

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0
        || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        || !(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!link || link.download || link.relList.contains("external")
        || (link.target && link.target !== "_self")) return;
      const destination = new URL(link.href, window.location.href);
      if (!["http:", "https:"].includes(destination.protocol)
        || destination.origin !== window.location.origin
        || (destination.pathname === window.location.pathname
          && destination.search === window.location.search
          && destination.hash)) return;

      event.preventDefault();
      beginNavigation(() => window.location.assign(destination.href));
    });

    const previousOrigin = sessionStorage.getItem(transitionStorageKey);
    sessionStorage.removeItem(transitionStorageKey);
    if (previousOrigin === window.location.origin && document.referrer
      && new URL(document.referrer).origin === window.location.origin) {
      showLoader();
    }

    window.addEventListener("beforeunload", () => {
      sessionStorage.setItem(transitionStorageKey, window.location.origin);
      showLoader();
    });
    window.addEventListener("pageshow", () => {
      sessionStorage.removeItem(transitionStorageKey);
      hideLoader();
    });
  }

  async function loadNotifications(controlBar) {
    const bell = controlBar.querySelector(".finora-bell");
    const dot = controlBar.querySelector(".finora-notification-dot");
    const list = controlBar.querySelector(".finora-notification-list");
    try {
      const result = await window.finoraApi.request("/invoices?take=100&status=Vencido");
      const overdueInvoices = Array.isArray(result.data) ? result.data : [];
      dot.hidden = overdueInvoices.length === 0;
      bell.classList.toggle("has-notifications", overdueInvoices.length > 0);
      bell.setAttribute(
        "aria-label",
        overdueInvoices.length
          ? `${translations[language]?.["Notificações"] ?? "Notificações"}: ${overdueInvoices.length}`
          : translations[language]?.["Notificações"] ?? "Notificações",
      );
      if (overdueInvoices.length) {
        list.replaceChildren(
          ...overdueInvoices.map((invoice) => {
            const item = document.createElement("a");
            item.className = "finora-notification-item";
            item.href = "facturas.html";
            item.textContent = `${translations[language]?.["Factura vencida"] ?? "Factura vencida"}: ${invoice.invoiceNumber}`;
            return item;
          }),
        );
      }
    } catch (error) {
      console.warn("Finora notifications could not be loaded.", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installControls, { once: true });
  } else {
    installControls();
  }
})();
