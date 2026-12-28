// panel options (saved in dashboard JSON)
export interface TopologyOptions {
  general: GeneralConfig;
  nodes: NodeConfig[];
  connections: ConnectionConfig[];
  appearance: AppearanceConfig;
  colors: ColorsConfig;
  interaction: InteractionConfig;
}

export interface GeneralConfig {
  title: string;
  titleSize: number;
}

// custom metric config — supports regex matching, thresholds, grafana units etc
export interface CustomMetric {
  id: string;
  name: string;
  icon?: string;
  field: string;
  isRegex: boolean;
  aggregation: string;
  unit: string;
  enabled: boolean;
  alertThreshold: number;
  alertColor: string;
  decimals: number;
  isDefault?: boolean;
}

// legacy metric config (kept for old dashboard compat)
export interface MetricConfig {
  field: string;
  enabled: boolean;
  alertThreshold: number;
  alertColor: string;
}

// single node on the topology canvas
export interface NodeConfig {
  id: string;
  name: string;
  hostName: string;
  icon: string;
  ip: string;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  pingField: string;
  // SE77E: box without any status source (drawn only): gray, never counts as a problem
  noStatus?: boolean;
  pingOnlineValue: number;
  uptimeField: string;
  bgColor: string;
  iconColor: string;
  textColor: string;
  textSize: number;
  iconSize: number;
  cpuMetric: MetricConfig;
  memoryMetric: MetricConfig;
  lossMetric: MetricConfig;
  responseTimeMetric: MetricConfig;
  customMetrics?: CustomMetric[];
  // SE77E: clicking the node opens this URL (e.g. /d/pop-igre). Empty = no link.
  link?: string;
  // SE77E: extra lines shown in the hover box (IP is shown from `ip`)
  details?: NodeDetail[];
  // SE77E: this node starts closed; a click shows/hides the nodes whose groupParent is it
  collapseChildren?: boolean;
  // SE77E: id of the node that hides/shows this one
  groupParent?: string;
  // SE77E: other hosts watched by this node (e.g. everything inside a POP). If any of them
  // has `field` = 0 (ping down), the node turns alert color and shows how many are down.
  // `field` is an item name or a /regex/; hosts without that item (no data) are ignored.
  watch?: NodeWatch;
  // SE77E: ids of the nodes that hang from this one (e.g. POPs fed through this POP). If any
  // of them, or anything below them, is offline or has something watched down, this node
  // (when online and fine itself) turns alert color and shows "siga: <name>".
  follow?: string[];
}

export interface NodeWatch {
  field: string;
  hosts: string[];
  // color when something watched is down: 'alert' (orange, default) or 'offline' (red)
  color?: 'alert' | 'offline';
}

export interface NodeDetail {
  label: string;
  value: string;
}

// connection between two nodes — traffic data, style, metrics
export interface ConnectionConfig {
  id: string;
  sourceId: string;
  targetId: string;
  sourceHandle: string;
  targetHandle: string;
  capacity: number;
  interfaceName: string;
  alias: string;
  lineStyle: string;
  animated: boolean;
  showTraffic: boolean;
  convertBits?: boolean;
  downloadField: string;
  uploadField: string;
  unit?: string;
  customMetrics?: CustomMetric[];
}

export interface AppearanceConfig {
  bgColor: string;
  showGrid: boolean;
  gridSize: number;
  gridColor: string;
  showDonateCard: boolean;
}

export interface ColorsConfig {
  online: string;
  offline: string;
  alert: string;
}

export interface InteractionConfig {
  enableZoom: boolean;
  enablePan: boolean;
  showMiniMap: boolean;
  showLegend: boolean;
  showWelcome: boolean;
  // SE77E: custom legend (replaces Online/Offline/Alert) + help opened by a click
  legendExtra?: LegendExtra;
}

export interface LegendExtra {
  items?: Array<{ label: string; color: string }>;
  helpTitle?: string;
  help?: Array<{ title: string; lines: string[] }>;
}

// single metric from a zabbix interface (in/out traffic etc)
export interface ZabbixInterfaceMetric {
  value: number | string;
  units: string;
  itemid: string;
}

export interface ZabbixInterfaceData {
  [metricName: string]: ZabbixInterfaceMetric;
}

// host data parsed from grafana data frames
export interface ZabbixHost {
  name: string;
  ip: string;
  ping: number | string;
  loss: number | string;
  latency: number | string;
  interfaces: Record<string, ZabbixInterfaceData>;
  items: Record<string, number | string>;
}

// parser output
export interface ParsedMetrics {
  hosts: Record<string, ZabbixHost>;
  fieldNames: string[];
  hostNames: string[];
  hostFieldMap: Record<string, string[]>;
}
