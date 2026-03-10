/**
 * Centralized analytics event definitions.
 * Naming pattern: secao_elemento_acao
 */
export const AnalyticsEvents = {
  /* ─── Auth ───────────────────────────────────────────────── */
  AuthLoginFormSubmit:        'auth_login_form_submit',
  AuthLoginSocialClick:       'auth_login_social_click',
  AuthForgotPasswordClick:    'auth_forgot_password_click',
  AuthRegisterFormSubmit:     'auth_register_form_submit',
  AuthRegisterSocialClick:    'auth_register_social_click',
  AuthCreateClinicFormSubmit: 'auth_create_clinic_form_submit',

  /* ─── Sidebar ────────────────────────────────────────────── */
  SidebarResumoClick:         'sidebar_resumo_click',
  SidebarAgendamentosClick:   'sidebar_agendamentos_click',
  SidebarChatClick:           'sidebar_chat_click',
  SidebarUsuariosClick:       'sidebar_usuarios_click',
  SidebarEvolutionApiClick:   'sidebar_evolution_api_click',

  /* ─── Avatar Menu ────────────────────────────────────────── */
  AvatarMenuOpen:                   'avatar_menu_open',
  AvatarMenuConvitesClick:          'avatar_menu_convites_click',
  AvatarMenuConfiguracoesClick:     'avatar_menu_configuracoes_click',
  AvatarMenuLocaisClick:            'avatar_menu_locais_click',
  AvatarMenuPerfilClick:            'avatar_menu_perfil_click',
  AvatarMenuHorariosClick:          'avatar_menu_horarios_click',

  /* ─── Convites ───────────────────────────────────────────── */
  ConvitesEnviarClick:        'convites_enviar_click',
  ConvitesFormSubmit:         'convites_form_submit',

  /* ─── Configurações ──────────────────────────────────────── */
  ConfigNovoServicoClick:     'config_novo_servico_click',
  ConfigNovoServicoSubmit:    'config_novo_servico_submit',
  ConfigNovoTipoAgendClick:   'config_novo_tipo_agend_click',
  ConfigNovoTipoAgendSubmit:  'config_novo_tipo_agend_submit',

  /* ─── Locais de atendimento ──────────────────────────────── */
  LocaisNovoLocalClick:       'locais_novo_local_click',
  LocaisNovoLocalSubmit:      'locais_novo_local_submit',

  /* ─── Perfil ─────────────────────────────────────────────── */
  PerfilProcedimentosClick:         'perfil_procedimentos_click',
  PerfilNovoProcedimentoClick:      'perfil_novo_procedimento_click',
  PerfilNovoProcedimentoSubmit:     'perfil_novo_procedimento_submit',
  PerfilMeusSitesClick:             'perfil_meus_sites_click',
  PerfilInfoPessoaisClick:          'perfil_info_pessoais_click',
  PerfilInfoPessoaisEditarSubmit:   'perfil_info_pessoais_editar_submit',

  /* ─── Horários semanais ──────────────────────────────────── */
  HorariosSemanaisSave:       'horarios_semanais_save',

  /* ─── Agendamentos ───────────────────────────────────────── */
  AgendamentosCriarClick:     'agendamentos_criar_click',
  AgendamentosCriarSubmit:    'agendamentos_criar_submit',

  /* ─── Chat ───────────────────────────────────────────────── */
  ChatSendMessage:            'chat_send_message',

  /* ─── Admin ──────────────────────────────────────────────── */
  AdminUsuariosInviteClick:   'admin_usuarios_invite_click',
  AdminEvolutionApiSave:      'admin_evolution_api_save',

  /* ─── LGPD ───────────────────────────────────────────────── */
  CookieConsentAcceptAll:     'cookie_consent_accept_all',
  CookieConsentReject:        'cookie_consent_reject',
  CookieConsentCustomize:     'cookie_consent_customize',
} as const;

export type AnalyticsEvent = typeof AnalyticsEvents[keyof typeof AnalyticsEvents];

export function TrackEvent(event: AnalyticsEvent, properties?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  // Replace with your analytics provider (e.g. Segment, Amplitude, GA4)
  console.log('[Analytics]', event, properties);
}
