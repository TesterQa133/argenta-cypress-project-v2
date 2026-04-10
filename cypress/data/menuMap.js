export const menuMap = {
  dashboard: {
    main: 'Dashboard',
    path: '/dashboard',
  },
  financeiro: {
    main: 'Financeiro',
    submenus: {
      depositoAntecipado: 'Deposito antecipado',
      faturamento: 'Faturamento',
    },
  },
  relatorios: {
    main: 'Relatórios',
    submenus: {
      depositoAntecipado: 'Deposito antecipado',
      minhasCompras: 'Minhas compras',
    },
  },
  frota: {
    main: 'Frota',
    submenus: {
      placas: 'Placas',
    },
  },
  administrativo: {
    main: 'Administrativo',
    submenus: {
      consulta: {
        main: 'Consulta',
        children: {
          grupo: 'Grupo',
          unidade: 'Unidade',
        },
      },
      agrupamentoRestricao: 'Agrupamento restrição',
      segmentoCredito: 'Segmento de credito',
      marketing: {
        main: 'Marketing',
        children: {
          carrossel: 'Carrossel',
          noticias: 'Noticias',
        },
      },
      recadoPDV: 'Recado PDV',
      parametros: 'Parametros',
      gerenciamentoUnidades: 'Gerenciamento de unidades',
    },
  },
  gestaoUsuarios: {
    main: 'Gestão de Usuários',
    submenus: {
      usuarios: 'Usuários',
      roles: 'Roles',
      perfil: 'Perfil',
      agrupamento: 'Agrupamento',
    },
  },
  gestao: {
    main: 'Gestão',
    submenus: {
      mandantes: 'Mandantes',
      empresa: 'Empresa',
      centroFilial: 'Centro/filial',
      cliente: 'Cliente',
      clienteConfiguracao: 'Cliente configuração',
      assessor: 'Assessor',
      carteira: 'Carteira',
      termoAceite: 'Termo-aceite',
      auditoria: 'Auditoria',
      inativacaoRota: 'Inativação de rota',
      monitoramentoIntegracoes: 'Monitoramento de integrações',
    },
  },
};
