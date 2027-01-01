export type VTunnelSemanticEventName =
  | 'vpnState'
  | 'vpnStartedSuccess'
  | 'vpnStoppedSuccess'
  | 'newLog'
  | 'newDefaultConfig'
  | 'checkUserStarted'
  | 'checkUserResult'
  | 'checkUserError'
  | 'limitExceeded'
  | 'messageError'
  | 'showSuccessToast'
  | 'showErrorToast'
  | 'notification'
  | 'localIp'
  | 'localIpv6'
  | 'networkName'
  | 'pingResult'
  | 'checkingAppUpdate'
  | 'airplaneState'
  | 'hotSpotState'
  | 'hotSpotInfo'
  | 'reloadRequest'
  | 'playUpdateState'
  | 'configImport'
  | 'adsTimerUpdated'
  | 'adsTimeWarning'
  | 'adsTimeExpired'
  | 'adsRewardedState'
  | 'backPressed';

export type VTunnelCallbackName =
  | 'VtAdsTimerUpdatedEvent'
  | 'vtAdsTimerUpdatedListener'
  | 'DtAdsTimerUpdatedEvent'
  | 'dtAdsTimerUpdatedListener'
  | 'VtAdsTimeWarningEvent'
  | 'vtAdsTimeWarningListener'
  | 'DtAdsTimeWarningEvent'
  | 'dtAdsTimeWarningListener'
  | 'VtAdsTimeExpiredEvent'
  | 'vtAdsTimeExpiredListener'
  | 'DtAdsTimeExpiredEvent'
  | 'dtAdsTimeExpiredListener'
  | 'VtAdsRewardedStateEvent'
  | 'vtAdsRewardedStateListener'
  | 'DtAdsRewardedStateEvent'
  | 'dtAdsRewardedStateListener'

  | 'VtVpnStateEvent'
  | 'VtVpnStartedSuccessEvent'
  | 'VtVpnStoppedSuccessEvent'
  | 'VtNewLogEvent'
  | 'VtNewDefaultConfigEvent'
  | 'VtCheckUserStartedEvent'
  | 'VtCheckUserResultEvent'
  | 'VtCheckUserErrorEvent'
  | 'VtLimitExceededEvent'
  | 'VtMessageErrorEvent'
  | 'VtSuccessToastEvent'
  | 'VtErrorToastEvent'
  | 'VtNotificationEvent'
  | 'VtLocalIpEvent'
  | 'VtLocalIpv6Event'
  | 'VtNetworkNameEvent'
  | 'VtPingResultEvent'
  | 'VtCheckingAppUpdateEvent'
  | 'VtAirplaneStateEvent'
  | 'VtHotSpotStateEvent'
  | 'VtHotSpotInfoEvent'
  | 'VtReloadRequestEvent'
  | 'VtPlayUpdateStateEvent'
  | 'VtConfigImportEvent'
  | 'vtVpnStateListener'
  | 'vtVpnStartedSuccessListener'
  | 'vtVpnStoppedSuccessListener'
  | 'vtOnNewLogListener'
  | 'vtConfigClickListener'
  | 'vtCheckUserStartedListener'
  | 'vtCheckUserModelListener'
  | 'vtCheckUserErrorListener'
  | 'vtLimitExceededListener'
  | 'vtMessageErrorListener'
  | 'vtShowSuccessToastListener'
  | 'vtShowErrorToastListener'
  | 'vtLocalIpListener'
  | 'vtLocalIpv6Listener'
  | 'vtNetworkNameListener'
  | 'vtPingResultListener'
  | 'vtCheckingAppUpdateListener'
  | 'vtAirplaneStateListener'
  | 'vtHotSpotStateListener'
  | 'vtHotSpotInfoListener'
  | 'vtReloadRequestListener'
  | 'vtPlayUpdateStateListener'
  | 'vtConfigImportListener'
  | 'VtBackPressedEvent'
  | 'vtBackPressedListener'
  | 'DtVpnStateEvent'
  | 'DtVpnStartedSuccessEvent'
  | 'DtVpnStoppedSuccessEvent'
  | 'DtNewLogEvent'
  | 'DtNewDefaultConfigEvent'
  | 'DtCheckUserStartedEvent'
  | 'DtCheckUserResultEvent'
  | 'DtCheckUserErrorEvent'
  | 'DtLimitExceededEvent'
  | 'DtMessageErrorEvent'
  | 'DtSuccessToastEvent'
  | 'DtErrorToastEvent'
  | 'DtNotificationEvent'
  | 'DtLocalIpEvent'
  | 'DtLocalIpv6Event'
  | 'DtNetworkNameEvent'
  | 'DtPingResultEvent'
  | 'DtCheckingAppUpdateEvent'
  | 'DtAirplaneStateEvent'
  | 'DtHotSpotStateEvent'
  | 'DtHotSpotInfoEvent'
  | 'DtReloadRequestEvent'
  | 'DtPlayUpdateStateEvent'
  | 'DtConfigImportEvent'
  | 'dtVpnStateListener'
  | 'dtVpnStartedSuccessListener'
  | 'dtVpnStoppedSuccessListener'
  | 'dtOnNewLogListener'
  | 'dtConfigClickListener'
  | 'dtCheckUserStartedListener'
  | 'dtCheckUserModelListener'
  | 'dtCheckUserErrorListener'
  | 'dtLimitExceededListener'
  | 'dtMessageErrorListener'
  | 'dtShowSuccessToastListener'
  | 'dtShowErrorToastListener'
  | 'dtLocalIpListener'
  | 'dtLocalIpv6Listener'
  | 'dtNetworkNameListener'
  | 'dtPingResultListener'
  | 'dtCheckingAppUpdateListener'
  | 'dtAirplaneStateListener'
  | 'dtHotSpotStateListener'
  | 'dtHotSpotInfoListener'
  | 'dtReloadRequestListener'
  | 'dtPlayUpdateStateListener'
  | 'dtConfigImportListener'
  | 'DtBackPressedEvent'
  | 'dtBackPressedListener';

export type DTunnelBridgeObjectName =
  | 'DtSetConfig'
  | 'DtGetConfigs'
  | 'DtGetCategories'
  | 'DtGetSelectedCategory'
  | 'DtGetSelectedCategoryId'
  | 'DtGetConfigsByCategory'
  | 'DtGetSelectedConfig'
  | 'DtGetSelectedConfigId'
  | 'DtGetConfigCount'
  | 'DtGetDefaultConfig'
  | 'DtExecuteDialogConfig'
  | 'DtGetImportPublicKey'
  | 'DtCopyImportPublicKey'
  | 'DtImportConfig'
  | 'DtHasPendingConfigImport'
  | 'DtGetPendingConfigImportDetails'
  | 'DtUsername'
  | 'DtPassword'
  | 'DtGetLocalConfigVersion'
  | 'DtCDNCount'
  | 'DtEndpointCount'
  | 'DtUuid'
  | 'DtGetUser'
  | 'DtGetLogs'
  | 'DtClearLogs'
  | 'DtShareLogs'
  | 'DtExecuteVpnStart'
  | 'DtExecuteVpnStop'
  | 'DtGetVpnState'
  | 'DtIsVpnRunning'
  | 'DtStartAppUpdate'
  | 'DtStartCheckUser'
  | 'DtShowLoggerDialog'
  | 'DtGetLocalIP'
  | 'DtGetLocalIPv6'
  | 'DtGetLocalIPs'
  | 'DtAirplaneActivate'
  | 'DtAirplaneDeactivate'
  | 'DtAirplaneState'
  | 'DtAppIsCurrentAssistant'
  | 'DtShowMenuDialog'
  | 'DtShowDialogAdsRewarded'
  | 'DtIsAdsEnabled'
  | 'DtGetRemainingConnectionTime'
  | 'DtGetRemainingConnectionTimerText'
  | 'DtGetLastVpnError'
  | 'DtGetNetworkName'
  | 'DtGetPingResult'
  | 'DtPingResult'
  | 'DtTranslateText'
  | 'DtCleanApp'
  | 'DtGoToVoiceInputSettings'
  | 'DtGetAppConfig'
  | 'DtIgnoreBatteryOptimizations'
  | 'DtStartApnActivity'
  | 'DtStartNetworkActivity'
  | 'DtStartWebViewActivity'
  | 'DtStartRadioInfoActivity'
  | 'DtGetDeviceID'
  | 'DtSendNotification'
  | 'DtGetNetworkData'
  | 'DtGetStatusBarHeight'
  | 'DtGetNavigationBarHeight'
  | 'DtOpenExternalUrl'
  | 'DtStartHotSpotService'
  | 'DtStopHotSpotService'
  | 'DtGetStatusHotSpotService'
  | 'DtGetHotSpotInfo'
  | 'DtGetNetworkDownloadBytes'
  | 'DtGetNetworkUploadBytes'
  | 'DtGetStatsSnapshot'
  | 'DtAppVersion'
  | 'DtActionHandler'
  | 'DtCloseApp'
  | 'DtMinimizeApp'
  | 'DtCopyToClipboard'
  | 'DtGetClipboardText'
  | 'DtShowToast'
  | 'DtVibrate'
  | 'DtIsDarkMode'
  | 'DtGetAppColors'
  | 'DtGetDiagnosticReport'
  | 'DtCopyDiagnosticReport'
  | 'DtIsSafeMode'
  | 'DtCustomDns'
  | 'DtShowCustomDnsDialog'
  | 'DtPlayUpdate'
  | 'DtAds'
  | 'DtConfigImport';

export type VTOnlyBridgeObjectName =
  | 'VtSetConfig'
  | 'VtGetConfigs'
  | 'VtGetCategories'
  | 'VtGetSelectedCategory'
  | 'VtGetSelectedCategoryId'
  | 'VtGetConfigsByCategory'
  | 'VtGetSelectedConfig'
  | 'VtGetSelectedConfigId'
  | 'VtGetConfigCount'
  | 'VtGetDefaultConfig'
  | 'VtExecuteDialogConfig'
  | 'VtGetImportPublicKey'
  | 'VtCopyImportPublicKey'
  | 'VtImportConfig'
  | 'VtHasPendingConfigImport'
  | 'VtGetPendingConfigImportDetails'
  | 'VtUsername'
  | 'VtPassword'
  | 'VtGetLocalConfigVersion'
  | 'VtCDNCount'
  | 'VtEndpointCount'
  | 'VtUuid'
  | 'VtGetUser'
  | 'VtGetLogs'
  | 'VtClearLogs'
  | 'VtShareLogs'
  | 'VtExecuteVpnStart'
  | 'VtExecuteVpnStop'
  | 'VtGetVpnState'
  | 'VtIsVpnRunning'
  | 'VtStartAppUpdate'
  | 'VtStartCheckUser'
  | 'VtShowLoggerDialog'
  | 'VtGetLocalIP'
  | 'VtGetLocalIPv6'
  | 'VtGetLocalIPs'
  | 'VtAirplaneActivate'
  | 'VtAirplaneDeactivate'
  | 'VtAirplaneState'
  | 'VtAppIsCurrentAssistant'
  | 'VtShowMenuDialog'
  | 'VtShowDialogAdsRewarded'
  | 'VtIsAdsEnabled'
  | 'VtGetRemainingConnectionTime'
  | 'VtGetRemainingConnectionTimerText'
  | 'VtGetLastVpnError'
  | 'VtGetNetworkName'
  | 'VtGetPingResult'
  | 'VtPingResult'
  | 'VtTranslateText'
  | 'VtCleanApp'
  | 'VtGoToVoiceInputSettings'
  | 'VtGetAppConfig'
  | 'VtIgnoreBatteryOptimizations'
  | 'VtStartApnActivity'
  | 'VtStartNetworkActivity'
  | 'VtStartWebViewActivity'
  | 'VtStartRadioInfoActivity'
  | 'VtGetDeviceID'
  | 'VtSendNotification'
  | 'VtGetNetworkData'
  | 'VtGetStatusBarHeight'
  | 'VtGetNavigationBarHeight'
  | 'VtOpenExternalUrl'
  | 'VtStartHotSpotService'
  | 'VtStopHotSpotService'
  | 'VtGetStatusHotSpotService'
  | 'VtGetHotSpotInfo'
  | 'VtGetNetworkDownloadBytes'
  | 'VtGetNetworkUploadBytes'
  | 'VtGetStatsSnapshot'
  | 'VtAppVersion'
  | 'VtActionHandler'
  | 'VtCloseApp'
  | 'VtMinimizeApp'
  | 'VtCopyToClipboard'
  | 'VtGetClipboardText'
  | 'VtShowToast'
  | 'VtVibrate'
  | 'VtIsDarkMode'
  | 'VtGetAppColors'
  | 'VtGetDiagnosticReport'
  | 'VtCopyDiagnosticReport'
  | 'VtIsSafeMode'
  | 'VtCustomDns'
  | 'VtShowCustomDnsDialog'
  | 'VtPlayUpdate'
  | 'VtAds'
  | 'VtConfigImport';

export type VTunnelBridgeObjectName = VTOnlyBridgeObjectName | DTunnelBridgeObjectName;

export type VTunnelVPNState =
  | 'CONNECTED'
  | 'DISCONNECTED'
  | 'CONNECTING'
  | 'STOPPING'
  | 'NO_NETWORK'
  | 'AUTH'
  | 'AUTH_FAILED';

export type VTunnelAirplaneState = 'ACTIVE' | 'INACTIVE' | 'ACTIVATING' | 'DEACTIVATING';
export type VTunnelAssistantState = 'ENABLED' | 'DISABLED';
export type VTunnelHotSpotStatus = 'RUNNING' | 'STOPPED' | 'STARTING' | 'STOPPING';

export interface VTunnelHotSpotInfo {
  state: VTunnelHotSpotStatus | string;
  running: boolean;
  ip: string;
  httpPort: number;
  socksPort: number;
  socksUdpPort?: number;
  udpSupported?: boolean;
  httpProxy: string;
  socksProxy: string;
  socksUdpProxy?: string;
  pacUrl: string;
  helpUrl: string;
  /** WhatsApp built-in proxy (raw TCP) chat port; 0 when stopped or the port could not be opened. */
  whatsappChatPort?: number;
  /** WhatsApp built-in proxy media port; 0 when stopped or the port could not be opened. */
  whatsappMediaPort?: number;
  /** Host to type in WhatsApp → Proxy; empty when the WhatsApp proxy is not running. */
  whatsappProxy?: string;
}

export type VTunnelPlayUpdateStatus =
  | 'idle'
  | 'none'
  | 'unavailable'
  | 'available'
  | 'downloading'
  | 'downloaded'
  | 'installing'
  | 'installed'
  | 'canceled'
  | 'failed';

export type VTunnelPlayUpdateType = 'FLEXIBLE' | 'IMMEDIATE';

export interface VTunnelPlayUpdateState {
  status: VTunnelPlayUpdateStatus;
  /** Panel APP_PLAY_UPDATE_MODE: OFF, FLEXIBLE or IMMEDIATE. */
  mode: 'OFF' | VTunnelPlayUpdateType | string;
  /** false when the panel disabled the native "update ready" dialog. */
  nativePrompt: boolean;
  availableVersionCode: number;
  /** Days since Play learned about the update; -1 when unknown. */
  stalenessDays: number;
  flexibleAllowed: boolean;
  immediateAllowed: boolean;
  bytesDownloaded: number;
  totalBytesToDownload: number;
}

export type VTunnelConfigImportStatus = 'pending' | 'imported' | 'rejected' | 'failed';

export type VTunnelConfigImportSource = 'deeplink' | 'clipboard';

export interface VTunnelConfigImportItem {
  /** Present only after the import (status "imported"). */
  id?: number;
  name: string;
  description: string | null;
  mode: string;
}

export interface VTunnelConfigImportState {
  status: VTunnelConfigImportStatus;
  source: VTunnelConfigImportSource | string | null;
  count: number;
  configs: VTunnelConfigImportItem[];
}

export type VTunnelAction =
  | 'CDN_UPDATE'
  | 'CONFIG_UPDATE'
  | 'CATEGORY_UPDATE'
  | 'APP_CONFIG_UPDATE'
  | 'APP_TEXT_UPDATE'
  | 'APP_START_VPN'
  | 'APP_RECONNECT_VPN'
  | 'APP_RESTART_VPN'
  | 'APP_STOP_VPN'
  | 'FCM_TOKEN';

export interface VTunnelNotification {
  title: string;
  message: string;
  image: string;
}

export interface VTunnelMessage {
  title: string;
  content: string;
}

export interface VTunnelCheckUserResult {
  username: string;
  count_connections: string;
  limit_connections: string;
  expiration_date: string;
  expiration_days: string;
}

export type VTunnelLogEntry = Record<string, string>;

export interface VTunnelConfigListItem {
  id: number;
  name: string;
  description: string | null;
  mode: string;
  sorter: number;
  icon: string | null;
  requires_username?: boolean;
  requires_password?: boolean;
  requires_uuid?: boolean;
}

export interface VTunnelCategory {
  id: number;
  name: string;
  color: string;
  sorter: number;
  items: VTunnelConfigListItem[];
}

export interface VTunnelCategorySummary {
  id: number;
  name: string;
  color: string;
  sorter: number;
  count: number;
}

export interface VTunnelCategoryDetail {
  id: number;
  name: string;
  color: string;
  sorter: number;
}

export interface VTunnelUserCredentials {
  username: string;
  password: string;
  uuid: string;
}

export interface VTunnelPendingImport {
  payload: string;
}

export interface VTunnelAppColors {
  backgroundColor: string;
  cardColor: string;
  cardStatusColor: string;
  cardConfigColor: string;
  dialogBackgroundColor: string;
  dialogLoggerColor: string;
  borderColor: string;
  inputColor: string;
  textColor: string;
  buttonColor: string;
  iconColor: string;
}

export interface VTunnelDefaultConfig {
  id: number;
  category_id: number;
  name: string;
  description: string;
  mode: string;
  sorter: number;
  icon: string;
  requires_username?: boolean;
  requires_password?: boolean;
  requires_uuid?: boolean;
}

export interface VTunnelNetworkData {
  type_name: string | null;
  extra_info: string | null;
  type: string | null;
  reason: string | null;
  detailed_state: string | null;
}

export interface VTunnelAppConfigValue<T = unknown> {
  value: T;
}

export interface VTunnelCustomDnsConfig {
  enabled: boolean;
  primary: string;
  secondary: string;
  primaryIpv6?: string;
  secondaryIpv6?: string;
  servers: string[];
}

export interface VTunnelDnsPreset {
  id?: string;
  name: string;
  primary: string;
  secondary: string;
  primaryIpv6?: string;
  secondaryIpv6?: string;
}

export type VTunnelParsedJson<T> = T | string | null;

export interface VTunnelEventPayloadMap {
  adsTimerUpdated: number;
  adsTimeWarning: VTunnelAdsState;
  adsTimeExpired: VTunnelAdsState;
  adsRewardedState: VTunnelRewardedAdState;

  vpnState: VTunnelVPNState | null;
  vpnStartedSuccess: undefined;
  vpnStoppedSuccess: undefined;
  newLog: undefined;
  newDefaultConfig: undefined;
  checkUserStarted: undefined;
  checkUserResult: VTunnelParsedJson<VTunnelCheckUserResult>;
  checkUserError: string | null;
  limitExceeded: undefined;
  messageError: VTunnelParsedJson<VTunnelMessage>;
  showSuccessToast: string | null;
  showErrorToast: string | null;
  notification: VTunnelParsedJson<VTunnelNotification>;
  localIp: string | null;
  localIpv6: string | null;
  networkName: string | null;
  pingResult: string | null;
  checkingAppUpdate: boolean | string | null;
  airplaneState: VTunnelAirplaneState | string | null;
  hotSpotState: VTunnelHotSpotStatus | string | null;
  hotSpotInfo: VTunnelParsedJson<VTunnelHotSpotInfo>;
  reloadRequest: string | null;
  playUpdateState: VTunnelParsedJson<VTunnelPlayUpdateState>;
  configImport: VTunnelParsedJson<VTunnelConfigImportState>;
  backPressed: undefined;
}

export interface VTunnelEventRawPayloadMap {
  adsTimerUpdated: string | number | null;
  adsTimeWarning: string | null;
  adsTimeExpired: string | null;
  adsRewardedState: string | null;

  vpnState: string | null;
  vpnStartedSuccess: undefined;
  vpnStoppedSuccess: undefined;
  newLog: undefined;
  newDefaultConfig: undefined;
  checkUserStarted: undefined;
  checkUserResult: string | null;
  checkUserError: string | null;
  limitExceeded: undefined;
  messageError: string | null;
  showSuccessToast: string | null;
  showErrorToast: string | null;
  notification: string | null;
  localIp: string | null;
  localIpv6: string | null;
  networkName: string | null;
  pingResult: string | null;
  checkingAppUpdate: boolean | string | null;
  airplaneState: string | null;
  hotSpotState: string | null;
  hotSpotInfo: string | null;
  reloadRequest: string | null;
  playUpdateState: string | null;
  configImport: string | null;
  backPressed: undefined;
}

export interface VTunnelEventCallbackMap {
  adsTimerUpdated: 'VtAdsTimerUpdatedEvent';
  adsTimeWarning: 'VtAdsTimeWarningEvent';
  adsTimeExpired: 'VtAdsTimeExpiredEvent';
  adsRewardedState: 'VtAdsRewardedStateEvent';

  vpnState: 'VtVpnStateEvent';
  vpnStartedSuccess: 'VtVpnStartedSuccessEvent';
  vpnStoppedSuccess: 'VtVpnStoppedSuccessEvent';
  newLog: 'VtNewLogEvent';
  newDefaultConfig: 'VtNewDefaultConfigEvent';
  checkUserStarted: 'VtCheckUserStartedEvent';
  checkUserResult: 'VtCheckUserResultEvent';
  checkUserError: 'VtCheckUserErrorEvent';
  limitExceeded: 'VtLimitExceededEvent';
  messageError: 'VtMessageErrorEvent';
  showSuccessToast: 'VtSuccessToastEvent';
  showErrorToast: 'VtErrorToastEvent';
  notification: 'VtNotificationEvent';
  localIp: 'VtLocalIpEvent';
  localIpv6: 'VtLocalIpv6Event';
  networkName: 'VtNetworkNameEvent';
  pingResult: 'VtPingResultEvent';
  checkingAppUpdate: 'VtCheckingAppUpdateEvent';
  airplaneState: 'VtAirplaneStateEvent';
  hotSpotState: 'VtHotSpotStateEvent';
  hotSpotInfo: 'VtHotSpotInfoEvent';
  reloadRequest: 'VtReloadRequestEvent';
  playUpdateState: 'VtPlayUpdateStateEvent';
  configImport: 'VtConfigImportEvent';
  backPressed: 'VtBackPressedEvent';
}

export interface DTunnelEventCallbackMap {
  adsTimerUpdated: 'DtAdsTimerUpdatedEvent';
  adsTimeWarning: 'DtAdsTimeWarningEvent';
  adsTimeExpired: 'DtAdsTimeExpiredEvent';
  adsRewardedState: 'DtAdsRewardedStateEvent';

  vpnState: 'DtVpnStateEvent';
  vpnStartedSuccess: 'DtVpnStartedSuccessEvent';
  vpnStoppedSuccess: 'DtVpnStoppedSuccessEvent';
  newLog: 'DtNewLogEvent';
  newDefaultConfig: 'DtNewDefaultConfigEvent';
  checkUserStarted: 'DtCheckUserStartedEvent';
  checkUserResult: 'DtCheckUserResultEvent';
  checkUserError: 'DtCheckUserErrorEvent';
  limitExceeded: 'DtLimitExceededEvent';
  messageError: 'DtMessageErrorEvent';
  showSuccessToast: 'DtSuccessToastEvent';
  showErrorToast: 'DtErrorToastEvent';
  notification: 'DtNotificationEvent';
  localIp: 'DtLocalIpEvent';
  localIpv6: 'DtLocalIpv6Event';
  networkName: 'DtNetworkNameEvent';
  pingResult: 'DtPingResultEvent';
  checkingAppUpdate: 'DtCheckingAppUpdateEvent';
  airplaneState: 'DtAirplaneStateEvent';
  hotSpotState: 'DtHotSpotStateEvent';
  hotSpotInfo: 'DtHotSpotInfoEvent';
  reloadRequest: 'DtReloadRequestEvent';
  playUpdateState: 'DtPlayUpdateStateEvent';
  configImport: 'DtConfigImportEvent';
  backPressed: 'DtBackPressedEvent';
}

export interface VTunnelCallbackToEventMap {
  VtAdsTimerUpdatedEvent: 'adsTimerUpdated';
  vtAdsTimerUpdatedListener: 'adsTimerUpdated';
  DtAdsTimerUpdatedEvent: 'adsTimerUpdated';
  dtAdsTimerUpdatedListener: 'adsTimerUpdated';
  VtAdsTimeWarningEvent: 'adsTimeWarning';
  vtAdsTimeWarningListener: 'adsTimeWarning';
  DtAdsTimeWarningEvent: 'adsTimeWarning';
  dtAdsTimeWarningListener: 'adsTimeWarning';
  VtAdsTimeExpiredEvent: 'adsTimeExpired';
  vtAdsTimeExpiredListener: 'adsTimeExpired';
  DtAdsTimeExpiredEvent: 'adsTimeExpired';
  dtAdsTimeExpiredListener: 'adsTimeExpired';
  VtAdsRewardedStateEvent: 'adsRewardedState';
  vtAdsRewardedStateListener: 'adsRewardedState';
  DtAdsRewardedStateEvent: 'adsRewardedState';
  dtAdsRewardedStateListener: 'adsRewardedState';

  VtVpnStateEvent: 'vpnState';
  vtVpnStateListener: 'vpnState';
  DtVpnStateEvent: 'vpnState';
  dtVpnStateListener: 'vpnState';
  VtVpnStartedSuccessEvent: 'vpnStartedSuccess';
  vtVpnStartedSuccessListener: 'vpnStartedSuccess';
  DtVpnStartedSuccessEvent: 'vpnStartedSuccess';
  dtVpnStartedSuccessListener: 'vpnStartedSuccess';
  VtVpnStoppedSuccessEvent: 'vpnStoppedSuccess';
  vtVpnStoppedSuccessListener: 'vpnStoppedSuccess';
  DtVpnStoppedSuccessEvent: 'vpnStoppedSuccess';
  dtVpnStoppedSuccessListener: 'vpnStoppedSuccess';
  VtNewLogEvent: 'newLog';
  vtOnNewLogListener: 'newLog';
  DtNewLogEvent: 'newLog';
  dtOnNewLogListener: 'newLog';
  VtNewDefaultConfigEvent: 'newDefaultConfig';
  vtConfigClickListener: 'newDefaultConfig';
  DtNewDefaultConfigEvent: 'newDefaultConfig';
  dtConfigClickListener: 'newDefaultConfig';
  VtCheckUserStartedEvent: 'checkUserStarted';
  vtCheckUserStartedListener: 'checkUserStarted';
  DtCheckUserStartedEvent: 'checkUserStarted';
  dtCheckUserStartedListener: 'checkUserStarted';
  VtLimitExceededEvent: 'limitExceeded';
  vtLimitExceededListener: 'limitExceeded';
  DtLimitExceededEvent: 'limitExceeded';
  dtLimitExceededListener: 'limitExceeded';
  VtCheckUserResultEvent: 'checkUserResult';
  vtCheckUserModelListener: 'checkUserResult';
  DtCheckUserResultEvent: 'checkUserResult';
  dtCheckUserModelListener: 'checkUserResult';
  VtCheckUserErrorEvent: 'checkUserError';
  vtCheckUserErrorListener: 'checkUserError';
  DtCheckUserErrorEvent: 'checkUserError';
  dtCheckUserErrorListener: 'checkUserError';
  VtMessageErrorEvent: 'messageError';
  vtMessageErrorListener: 'messageError';
  DtMessageErrorEvent: 'messageError';
  dtMessageErrorListener: 'messageError';
  VtSuccessToastEvent: 'showSuccessToast';
  vtShowSuccessToastListener: 'showSuccessToast';
  DtSuccessToastEvent: 'showSuccessToast';
  dtShowSuccessToastListener: 'showSuccessToast';
  VtErrorToastEvent: 'showErrorToast';
  vtShowErrorToastListener: 'showErrorToast';
  DtErrorToastEvent: 'showErrorToast';
  dtShowErrorToastListener: 'showErrorToast';
  VtNotificationEvent: 'notification';
  DtNotificationEvent: 'notification';
  VtLocalIpEvent: 'localIp';
  vtLocalIpListener: 'localIp';
  DtLocalIpEvent: 'localIp';
  dtLocalIpListener: 'localIp';
  VtLocalIpv6Event: 'localIpv6';
  vtLocalIpv6Listener: 'localIpv6';
  DtLocalIpv6Event: 'localIpv6';
  dtLocalIpv6Listener: 'localIpv6';
  VtNetworkNameEvent: 'networkName';
  vtNetworkNameListener: 'networkName';
  DtNetworkNameEvent: 'networkName';
  dtNetworkNameListener: 'networkName';
  VtPingResultEvent: 'pingResult';
  vtPingResultListener: 'pingResult';
  DtPingResultEvent: 'pingResult';
  dtPingResultListener: 'pingResult';
  VtCheckingAppUpdateEvent: 'checkingAppUpdate';
  vtCheckingAppUpdateListener: 'checkingAppUpdate';
  DtCheckingAppUpdateEvent: 'checkingAppUpdate';
  dtCheckingAppUpdateListener: 'checkingAppUpdate';
  VtAirplaneStateEvent: 'airplaneState';
  vtAirplaneStateListener: 'airplaneState';
  DtAirplaneStateEvent: 'airplaneState';
  dtAirplaneStateListener: 'airplaneState';
  VtHotSpotStateEvent: 'hotSpotState';
  vtHotSpotStateListener: 'hotSpotState';
  DtHotSpotStateEvent: 'hotSpotState';
  dtHotSpotStateListener: 'hotSpotState';
  VtHotSpotInfoEvent: 'hotSpotInfo';
  vtHotSpotInfoListener: 'hotSpotInfo';
  DtHotSpotInfoEvent: 'hotSpotInfo';
  dtHotSpotInfoListener: 'hotSpotInfo';
  VtReloadRequestEvent: 'reloadRequest';
  vtReloadRequestListener: 'reloadRequest';
  DtReloadRequestEvent: 'reloadRequest';
  dtReloadRequestListener: 'reloadRequest';
  VtPlayUpdateStateEvent: 'playUpdateState';
  vtPlayUpdateStateListener: 'playUpdateState';
  DtPlayUpdateStateEvent: 'playUpdateState';
  dtPlayUpdateStateListener: 'playUpdateState';
  VtConfigImportEvent: 'configImport';
  vtConfigImportListener: 'configImport';
  DtConfigImportEvent: 'configImport';
  dtConfigImportListener: 'configImport';
  VtBackPressedEvent: 'backPressed';
  vtBackPressedListener: 'backPressed';
  DtBackPressedEvent: 'backPressed';
  dtBackPressedListener: 'backPressed';
}

export interface VTunnelSemanticEventEnvelope<E extends VTunnelSemanticEventName = VTunnelSemanticEventName> {
  name: E;
  callbackName: VTunnelEventCallbackMap[E] | VTunnelCallbackName;
  payload: VTunnelEventPayloadMap[E];
  rawPayload: VTunnelEventRawPayloadMap[E];
  args: unknown[];
  timestamp: number;
  preventDefault(): void;
  readonly defaultPrevented: boolean;
}

export interface DTunnelSemanticEventEnvelope<E extends DTunnelSemanticEventName = DTunnelSemanticEventName> {
  name: E;
  callbackName: DTunnelEventCallbackMap[E];
  payload: VTunnelEventPayloadMap[E];
  rawPayload: VTunnelEventRawPayloadMap[E];
  args: unknown[];
  timestamp: number;
  preventDefault(): void;
  readonly defaultPrevented: boolean;
}

export type VTunnelBackPressedListener = (
  event: VTunnelSemanticEventEnvelope<'backPressed'>,
) => boolean | void;

export interface VTunnelNativeEventByCallback<C extends VTunnelCallbackName = VTunnelCallbackName> {
  name: C extends keyof VTunnelCallbackToEventMap ? VTunnelCallbackToEventMap[C] : string | null;
  callbackName: C;
  payload: C extends keyof VTunnelCallbackToEventMap
    ? VTunnelEventPayloadMap[VTunnelCallbackToEventMap[C]]
    : unknown;
  rawPayload: unknown;
  args: unknown[];
  timestamp: number;
}

export type VTunnelAnySemanticEventEnvelope = {
  [K in VTunnelSemanticEventName]: VTunnelSemanticEventEnvelope<K>;
}[VTunnelSemanticEventName];

export type VTunnelAnyNativeEventEnvelope = {
  [K in VTunnelCallbackName]: VTunnelNativeEventByCallback<K>;
}[VTunnelCallbackName];

export interface VTunnelErrorEvent {
  name: 'error';
  error: VTunnelBridgeError;
  timestamp: number;
}

export declare class VTunnelBridgeError extends Error {
  name: 'VTunnelBridgeError';
  code: string;
  details: Record<string, unknown>;
  constructor(code: string, message: string, details?: Record<string, unknown>);
}

export interface VTunnelBridgeHost {
  [key: string]: unknown;
}

export interface VTunnelSDKLogger {
  error(message?: unknown, ...optionalParams: unknown[]): void;
  warn?(message?: unknown, ...optionalParams: unknown[]): void;
  info?(message?: unknown, ...optionalParams: unknown[]): void;
  debug?(message?: unknown, ...optionalParams: unknown[]): void;
}

export interface VTunnelSDKOptions {
  window?: VTunnelBridgeHost;
  strict?: boolean;
  logger?: VTunnelSDKLogger | null;
  autoRegisterNativeEvents?: boolean;
}

export interface VTunnelDebugSnapshot {
  strict: boolean;
  autoRegisterNativeEvents: boolean;
  ready: boolean;
  bridgeAvailability: Record<string, boolean>;
  registeredNativeCallbacks: string[];
  timestamp: number;
}

export declare class VTunnelConfigModule {
  setConfig(id: number): void;
  getConfigs(): VTunnelCategory[] | null;
  getCategories(): VTunnelCategorySummary[] | null;
  getSelectedCategory(): VTunnelCategoryDetail | null;
  getSelectedCategoryId(): number | null;
  getConfigsByCategory(categoryId: number): VTunnelConfigListItem[] | null;
  getSelectedConfig(): VTunnelDefaultConfig | null;
  getSelectedConfigId(): number | null;
  getConfigCount(): number | null;
  getDefaultConfig(): VTunnelDefaultConfig | null;
  openConfigDialog(): void;
  getImportPublicKey(): string | null;
  copyImportPublicKey(): void;
  importConfig(payload: string): void;
  hasPendingConfigImport(): boolean;
  getPendingConfigImportDetails(): VTunnelPendingImport | null;
  getUsername(): string | null;
  setUsername(value: string): void;
  getPassword(): string | null;
  setPassword(value: string): void;
  getLocalConfigVersion(): number | null;
  getCdnCount(): number | null;
  getEndpointCount(): number | null;
  getUuid(): string | null;
  setUuid(value: string): void;
  getUser(): VTunnelUserCredentials | null;
}

export declare class VTunnelMainModule {
  getLogs(): VTunnelLogEntry[] | null;
  clearLogs(): void;
  shareLogs(customText?: string): void;
  startVpn(): void;
  stopVpn(): void;
  getVpnState(): VTunnelVPNState | null;
  isVpnRunning(): boolean;
  startAppUpdate(): void;
  startCheckUser(): void;
  showLoggerDialog(): void;
  getLocalIp(): string | null;
  getLocalIpv6(): string | null;
  /** JSON string `{"ipv4":"...","ipv6":"..."}` (`ipv6` may be null). */
  getLocalIps(): string | null;
  activateAirplaneMode(): void;
  deactivateAirplaneMode(): void;
  getAirplaneState(): VTunnelAirplaneState | null;
  getAssistantState(): VTunnelAssistantState | null;
  isCurrentAssistantEnabled(): boolean;
  showMenuDialog(): void;
  showAdsRewardedDialog(): void;
  isAdsEnabled(): boolean;
  getRemainingConnectionTime(): number | null;
  getRemainingConnectionTimerText(): string | null;
  getLastVpnError(): string | null;
  getNetworkName(): string | null;
  getPingResult(): string | null;
}

export declare class VTunnelTextModule {
  translate(label: string | null): string | null;
}

export type VTunnelRewardedAdStatus = 'IDLE' | 'LOADING' | 'READY' | 'OPENING' | 'SHOWING' | 'REWARDED' | 'CLOSED' | 'FAILED' | 'CANCELLED' | 'REJECTED';
export interface VTunnelRewardedAdState {
  state: VTunnelRewardedAdStatus;
  ready: boolean;
  busy: boolean;
  requestId: string | null;
  rewardEarned: boolean;
  error: string | null;
  remainingSeconds: number;
  rewardSeconds: number;
}
export interface VTunnelAdsState {
  enabled: boolean;
  provider: 'APPODEAL';
  remainingSeconds: number;
  timerText: string;
  timerRunning: boolean;
  vpnConnected: boolean;
  graceUsed: boolean;
  initialSeconds: number;
  rewardSeconds: number;
  warningSeconds: number;
  rewarded: VTunnelRewardedAdState;
  nativeUi: { timer: boolean; warningPrompt: boolean; expiredPrompt: boolean; rewardedPrompt: boolean; rewardedLoading: boolean; banner: boolean };
}
export interface VTunnelAdsModule {
  /** Check before using on Android versions older than the Ads bridge. */
  isSupported(): boolean;
  getState(): VTunnelAdsState | null;
  preloadRewarded(): void;
  /** Starts rewarded video directly; respects the panel's native loading setting. */
  showRewarded(): void;
  /** Cancels a pending load; never interrupts a video that is already opening/showing. */
  cancelRewarded(): void;
}

export interface VTunnelStatsBatteryPoint {
  timeMs: number;
  levelPercent: number | null;
  chargeRemainingMah: number | null;
  intervalMs?: number;
  estimatedAppMah?: number;
}

export interface VTunnelStatsEnergyPoint {
  timeMs: number;
  intervalMs: number;
  estimatedAppMah: number;
}

export interface VTunnelStatsBatterySnapshot {
  currentLevelPercent: number | null;
  currentChargeRemainingMah: number | null;
  /** Net device battery-level change across available samples, not VTunnel-attributed drain. */
  usedLevelPercent24h: number | null;
  /** Net device charge-counter change across available samples, not VTunnel-attributed drain. */
  netChargeChangeMah24h: number | null;
  /** Estimated VTunnel-attributed energy consumed over the last 24 hours in mAh. */
  estimatedAppMah24h?: number | null;
  /** Estimated VTunnel-attributed battery share over the last 24 hours in percent. */
  estimatedAppPercent24h?: number | null;
  coverageMs: number;
  history: VTunnelStatsBatteryPoint[];
  energyHistory?: VTunnelStatsEnergyPoint[];
  foregroundCpuMs24h: number;
  backgroundCpuMs24h: number;
}

export interface VTunnelStatsVpnSnapshot {
  connected: boolean;
  sessions: number;
  totalConnectedMs: number;
  sessionDurationMs: number;
  /** Network bytes accounted to the VTunnel app UID; does not include other apps' tunneled payload. */
  appUidRxBytesThisSession: number | null;
  /** Network bytes accounted to the VTunnel app UID; does not include other apps' tunneled payload. */
  appUidTxBytesThisSession: number | null;
  appUidRxBytesTotal: number;
  appUidTxBytesTotal: number;
}

export interface VTunnelStatsSnapshot {
  capturedAtMs: number;
  vpn: VTunnelStatsVpnSnapshot;
  battery: VTunnelStatsBatterySnapshot;
}

export declare class VTunnelStatsModule {
  /** Reads a local snapshot; battery and CPU histories are sampled while the app is visible or VPN is connected. */
  getSnapshot(): VTunnelStatsSnapshot | null;
}

export declare class VTunnelAppModule {
  cleanApp(): void;
  goToVoiceInputSettings(): void;
  getAppConfig<T = unknown>(name: string): VTunnelAppConfigValue<T> | null;
  ignoreBatteryOptimizations(): void;
  startApnActivity(): void;
  startNetworkActivity(): void;
  startWebViewActivity(url?: string | null): void;
  startRadioInfoActivity(): void;
}

export declare class VTunnelAndroidModule {
  getDeviceId(): string | null;
  sendNotification(
    title: string,
    message: string,
    imageUrl?: string | null,
  ): void;
  getNetworkData(): VTunnelNetworkData | null;
  getStatusBarHeight(): number | null;
  getNavigationBarHeight(): number | null;
  openExternalUrl(url: string): void;
  /** Mirrors the native activation flow: opens Android hotspot settings when Wi-Fi tethering is off, otherwise starts the sharing proxy. Call again after enabling hotspot in Settings. */
  startHotSpotService(port?: number): void;
  stopHotSpotService(): void;
  getHotSpotStatus(): VTunnelHotSpotStatus | null;
  getHotSpotInfo(): VTunnelHotSpotInfo | null;
  isHotSpotRunning(): boolean;
  getNetworkDownloadBytes(): number | null;
  getNetworkUploadBytes(): number | null;
  getAppVersion(): string | null;
  handleAction(action: VTunnelAction | (string & {})): void;
  closeApp(): void;
  /** Sends the Android task to background without tearing down the WebView or VPN service. Falls back to closeApp() on older APKs. */
  minimizeApp(): void;
  copyToClipboard(text: string): void;
  getClipboardText(): string | null;
  showToast(message: string): void;
  vibrate(durationMillis?: number): void;
  isDarkMode(): boolean;
  getAppColors(): VTunnelAppColors | null;
  getDiagnosticReport(): string | null;
  copyDiagnosticReport(): void;
  isSafeMode(): boolean;
}

export declare class VTunnelDnsModule {
  get(): VTunnelCustomDnsConfig | null;
  isEnabled(): boolean;
  setEnabled(enabled: boolean): void;
  set(enabled: boolean, primary: string, secondary: string, primaryIpv6?: string, secondaryIpv6?: string): void;
  set(config: { enabled?: boolean; primary?: string; secondary?: string; primaryIpv6?: string; secondaryIpv6?: string }): void;
  save(enabled: boolean, primary: string, secondary: string, primaryIpv6?: string, secondaryIpv6?: string): void;
  save(config: { enabled?: boolean; primary?: string; secondary?: string; primaryIpv6?: string; secondaryIpv6?: string }): void;
  getPresets(): VTunnelDnsPreset[] | null;
  showDialog(): void;
}

/** Google Play In-App Updates (only for apps installed from Play). */
export declare class VTunnelPlayUpdateModule {
  getState(): VTunnelPlayUpdateState | null;
  /** Asks Play again; the result arrives through the `playUpdateState` event. */
  check(): void;
  /** Opens the Play update flow. Defaults to FLEXIBLE. */
  start(type?: VTunnelPlayUpdateType): void;
  /** Installs a downloaded FLEXIBLE update (the app restarts). */
  complete(): void;
  isDownloaded(): boolean;
}

/**
 * Offline config import (vt:// / vtunnel:// / dt:// deep links and clipboard).
 * With APP_CONFIG_IMPORT_NATIVE_PROMPT=false the app skips its dialog and emits
 * `configImport` with status "pending"; call confirm() or reject().
 */
export declare class VTunnelConfigImportModule {
  /** Preview of the pending import (not imported yet), or null. */
  getPending(): VTunnelConfigImportState | null;
  hasPending(): boolean;
  /** Imports the pending payload; the result arrives through the `configImport` event. */
  confirm(): void;
  /** Discards the pending payload. */
  reject(): void;
}

export declare class VTunnelSDK {
  static VERSION: string;
  static BRIDGE_OBJECTS: readonly VTunnelBridgeObjectName[];
  static VT_BRIDGE_OBJECTS: readonly VTunnelBridgeObjectName[];
  static DT_BRIDGE_OBJECTS: readonly VTunnelBridgeObjectName[];
  static EVENT_DEFINITIONS: Record<
    VTunnelSemanticEventName,
    {
      callbacks: readonly VTunnelCallbackName[];
      parseAsJson: boolean;
      cancelable: boolean;
    }
  >;
  static VTunnelBridgeError: typeof VTunnelBridgeError;
  static DTunnelBridgeError: typeof VTunnelBridgeError;

  readonly version: string;
  readonly window: VTunnelBridgeHost;
  readonly strict: boolean;
  readonly autoRegisterNativeEvents: boolean;

  readonly config: VTunnelConfigModule;
  readonly main: VTunnelMainModule;
  readonly stats: VTunnelStatsModule;
  readonly ads: VTunnelAdsModule;
  readonly text: VTunnelTextModule;
  readonly app: VTunnelAppModule;
  readonly android: VTunnelAndroidModule;
  readonly dns: VTunnelDnsModule;
  readonly playUpdate: VTunnelPlayUpdateModule;
  readonly configImport: VTunnelConfigImportModule;

  constructor(options?: VTunnelSDKOptions);

  on(
    eventName: 'backPressed',
    listener: VTunnelBackPressedListener,
  ): () => void;
  on<E extends VTunnelSemanticEventName>(
    eventName: E,
    listener: (event: VTunnelSemanticEventEnvelope<E>) => void,
  ): () => void;
  on(
    eventName: 'nativeEvent',
    listener: (event: VTunnelAnySemanticEventEnvelope) => void,
  ): () => void;
  on<E extends VTunnelCallbackName>(
    eventName: `native:${E}`,
    listener: (event: VTunnelNativeEventByCallback<E>) => void,
  ): () => void;
  on(
    eventName: `native:${string}`,
    listener: (event: VTunnelAnyNativeEventEnvelope) => void,
  ): () => void;
  on(
    eventName: 'error',
    listener: (event: VTunnelErrorEvent) => void,
  ): () => void;

  once<E extends VTunnelSemanticEventName>(
    eventName: E,
    listener: (event: VTunnelSemanticEventEnvelope<E>) => void,
  ): () => void;
  once(
    eventName: 'nativeEvent',
    listener: (event: VTunnelAnySemanticEventEnvelope) => void,
  ): () => void;
  once<E extends VTunnelCallbackName>(
    eventName: `native:${E}`,
    listener: (event: VTunnelNativeEventByCallback<E>) => void,
  ): () => void;
  once(
    eventName: `native:${string}`,
    listener: (event: VTunnelAnyNativeEventEnvelope) => void,
  ): () => void;
  once(
    eventName: 'error',
    listener: (event: VTunnelErrorEvent) => void,
  ): () => void;

  off(eventName: string, listener: (...args: unknown[]) => void): void;
  removeAllListeners(eventName?: string): void;

  onNativeEvent(
    listener: (event: VTunnelAnySemanticEventEnvelope) => void,
  ): () => void;
  onError(listener: (event: VTunnelErrorEvent) => void): () => void;
  /** Registers a LIFO Android back-button handler. Return `true` or call `event.preventDefault()` to consume the back press. */
  onBackPressed(listener: VTunnelBackPressedListener): () => void;

  getBridgeObject<T = unknown>(objectName: VTunnelBridgeObjectName | string): T;
  hasBridgeObject(objectName: VTunnelBridgeObjectName | string): boolean;
  getBridgeAvailability(): Record<VTunnelBridgeObjectName, boolean>;
  isReady(requiredObjects?: Array<VTunnelBridgeObjectName | string>): boolean;

  call<T = unknown>(
    objectName: VTunnelBridgeObjectName | string,
    methodName: string,
    args?: unknown[],
  ): T;
  callJson<T = unknown>(
    objectName: VTunnelBridgeObjectName | string,
    methodName: string,
    args?: unknown[],
  ): T | null;
  callVoid(
    objectName: VTunnelBridgeObjectName | string,
    methodName: string,
    args?: unknown[],
  ): void;

  registerNativeEventHandlers(): this;
  unregisterNativeEventHandlers(): this;

  createDebugSnapshot(): VTunnelDebugSnapshot;
  destroy(): void;
}

// Backward-compatibility Aliases
export type DTunnelSemanticEventName = VTunnelSemanticEventName;
export type DTunnelCallbackName = VTunnelCallbackName;
export type DTunnelVPNState = VTunnelVPNState;
export type DTunnelAirplaneState = VTunnelAirplaneState;
export type DTunnelAssistantState = VTunnelAssistantState;
export type DTunnelHotSpotStatus = VTunnelHotSpotStatus;
export type DTunnelHotSpotInfo = VTunnelHotSpotInfo;
export type DTunnelAction = VTunnelAction;
export type DTunnelNotification = VTunnelNotification;
export type DTunnelMessage = VTunnelMessage;
export type DTunnelCheckUserResult = VTunnelCheckUserResult;
export type DTunnelLogEntry = VTunnelLogEntry;
export type DTunnelConfigListItem = VTunnelConfigListItem;
export type DTunnelCategory = VTunnelCategory;
export type DTunnelCategorySummary = VTunnelCategorySummary;
export type DTunnelCategoryDetail = VTunnelCategoryDetail;
export type DTunnelUserCredentials = VTunnelUserCredentials;
export type DTunnelPendingImport = VTunnelPendingImport;
export type DTunnelAppColors = VTunnelAppColors;
export type DTunnelDefaultConfig = VTunnelDefaultConfig;
export type DTunnelNetworkData = VTunnelNetworkData;
export type DTunnelAppConfigValue<T = unknown> = VTunnelAppConfigValue<T>;
export type DTunnelParsedJson<T> = VTunnelParsedJson<T>;
export type DTunnelEventPayloadMap = VTunnelEventPayloadMap;
export type DTunnelEventRawPayloadMap = VTunnelEventRawPayloadMap;
export type DTunnelCallbackToEventMap = VTunnelCallbackToEventMap;
export type DTunnelNativeEventByCallback<C extends DTunnelCallbackName = DTunnelCallbackName> = VTunnelNativeEventByCallback<C>;
export type DTunnelAnySemanticEventEnvelope = VTunnelAnySemanticEventEnvelope;
export type DTunnelAnyNativeEventEnvelope = VTunnelAnyNativeEventEnvelope;
export type DTunnelErrorEvent = VTunnelErrorEvent;
export type DTunnelBridgeError = VTunnelBridgeError;
export declare const DTunnelBridgeError: typeof VTunnelBridgeError;
export type DTunnelBridgeHost = VTunnelBridgeHost;
export type DTunnelSDKLogger = VTunnelSDKLogger;
export type DTunnelSDKOptions = VTunnelSDKOptions;
export type DTunnelDebugSnapshot = VTunnelDebugSnapshot;
export type DTunnelConfigModule = VTunnelConfigModule;
export declare const DTunnelConfigModule: typeof VTunnelConfigModule;
export type DTunnelMainModule = VTunnelMainModule;
export declare const DTunnelMainModule: typeof VTunnelMainModule;
export type DTunnelTextModule = VTunnelTextModule;
export declare const DTunnelTextModule: typeof VTunnelTextModule;
export type DTunnelAdsModule = VTunnelAdsModule;
export type DTunnelAdsState = VTunnelAdsState;
export type DTunnelRewardedAdState = VTunnelRewardedAdState;
export type DTunnelRewardedAdStatus = VTunnelRewardedAdStatus;
export type DTunnelStatsBatteryPoint = VTunnelStatsBatteryPoint;
export type DTunnelStatsBatterySnapshot = VTunnelStatsBatterySnapshot;
export type DTunnelStatsVpnSnapshot = VTunnelStatsVpnSnapshot;
export type DTunnelStatsSnapshot = VTunnelStatsSnapshot;
export type DTunnelStatsModule = VTunnelStatsModule;
export declare const DTunnelStatsModule: typeof VTunnelStatsModule;
export type DTunnelAppModule = VTunnelAppModule;
export declare const DTunnelAppModule: typeof VTunnelAppModule;
export type DTunnelAndroidModule = VTunnelAndroidModule;
export declare const DTunnelAndroidModule: typeof VTunnelAndroidModule;
export type DTunnelCustomDnsConfig = VTunnelCustomDnsConfig;
export type DTunnelDnsPreset = VTunnelDnsPreset;
export type DTunnelDnsModule = VTunnelDnsModule;
export declare const DTunnelDnsModule: typeof VTunnelDnsModule;
export type DTunnelPlayUpdateStatus = VTunnelPlayUpdateStatus;
export type DTunnelPlayUpdateType = VTunnelPlayUpdateType;
export type DTunnelPlayUpdateState = VTunnelPlayUpdateState;
export type DTunnelPlayUpdateModule = VTunnelPlayUpdateModule;
export declare const DTunnelPlayUpdateModule: typeof VTunnelPlayUpdateModule;
export type DTunnelConfigImportStatus = VTunnelConfigImportStatus;
export type DTunnelConfigImportSource = VTunnelConfigImportSource;
export type DTunnelConfigImportItem = VTunnelConfigImportItem;
export type DTunnelConfigImportState = VTunnelConfigImportState;
export type DTunnelConfigImportModule = VTunnelConfigImportModule;
export declare const DTunnelConfigImportModule: typeof VTunnelConfigImportModule;

export declare class DTunnelSDK {
  static VERSION: string;
  static BRIDGE_OBJECTS: readonly DTunnelBridgeObjectName[];
  static EVENT_DEFINITIONS: Record<
    DTunnelSemanticEventName,
    {
      callbacks: readonly DTunnelCallbackName[];
      parseAsJson: boolean;
    }
  >;
  static DTunnelBridgeError: typeof DTunnelBridgeError;

  readonly version: string;
  readonly window: DTunnelBridgeHost;
  readonly strict: boolean;
  readonly autoRegisterNativeEvents: boolean;

  readonly config: DTunnelConfigModule;
  readonly main: DTunnelMainModule;
  readonly text: DTunnelTextModule;
  readonly app: DTunnelAppModule;
  readonly android: DTunnelAndroidModule;
  readonly dns: DTunnelDnsModule;
  readonly playUpdate: DTunnelPlayUpdateModule;
  readonly configImport: DTunnelConfigImportModule;

  constructor(options?: DTunnelSDKOptions);

  on<E extends DTunnelSemanticEventName>(
    eventName: E,
    listener: (event: DTunnelSemanticEventEnvelope<E>) => void,
  ): () => void;
  on(
    eventName: 'nativeEvent',
    listener: (event: DTunnelAnySemanticEventEnvelope) => void,
  ): () => void;
  on<E extends DTunnelCallbackName>(
    eventName: `native:${E}`,
    listener: (event: DTunnelNativeEventByCallback<E>) => void,
  ): () => void;
  on(
    eventName: `native:${string}`,
    listener: (event: DTunnelAnyNativeEventEnvelope) => void,
  ): () => void;
  on(
    eventName: 'error',
    listener: (event: DTunnelErrorEvent) => void,
  ): () => void;

  once<E extends DTunnelSemanticEventName>(
    eventName: E,
    listener: (event: DTunnelSemanticEventEnvelope<E>) => void,
  ): () => void;
  once(
    eventName: 'nativeEvent',
    listener: (event: DTunnelAnySemanticEventEnvelope) => void,
  ): () => void;
  once<E extends DTunnelCallbackName>(
    eventName: `native:${E}`,
    listener: (event: DTunnelNativeEventByCallback<E>) => void,
  ): () => void;
  once(
    eventName: `native:${string}`,
    listener: (event: DTunnelAnyNativeEventEnvelope) => void,
  ): () => void;
  once(
    eventName: 'error',
    listener: (event: DTunnelErrorEvent) => void,
  ): () => void;

  off(eventName: string, listener: (...args: unknown[]) => void): void;
  removeAllListeners(eventName?: string): void;

  onNativeEvent(
    listener: (event: DTunnelAnySemanticEventEnvelope) => void,
  ): () => void;
  onError(listener: (event: DTunnelErrorEvent) => void): () => void;

  getBridgeObject<T = unknown>(objectName: DTunnelBridgeObjectName | string): T;
  hasBridgeObject(objectName: DTunnelBridgeObjectName | string): boolean;
  getBridgeAvailability(): Record<DTunnelBridgeObjectName, boolean>;
  isReady(requiredObjects?: Array<DTunnelBridgeObjectName | string>): boolean;

  call<T = unknown>(
    objectName: DTunnelBridgeObjectName | string,
    methodName: string,
    args?: unknown[],
  ): T;
  callJson<T = unknown>(
    objectName: DTunnelBridgeObjectName | string,
    methodName: string,
    args?: unknown[],
  ): T | null;
  callVoid(
    objectName: DTunnelBridgeObjectName | string,
    methodName: string,
    args?: unknown[],
  ): void;

  registerNativeEventHandlers(): this;
  unregisterNativeEventHandlers(): this;

  createDebugSnapshot(): DTunnelDebugSnapshot;
  destroy(): void;
}

export default VTunnelSDK;
