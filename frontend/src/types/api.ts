export interface BinaryToolStatus {
  available: boolean;
  version: string | null;
  source: string;
}

export interface DatabaseStatus {
  connected: boolean;
  dialect: string;
  table_count: number;
}

export interface StorageStatus {
  ready: boolean;
  subdirectories: string[];
  max_upload_size_mb: number;
}

export interface HealthResponse {
  status: 'healthy' | 'degraded' | string;
  service: string;
  full_title: string;
  version: string;
  phase: string;
  timestamp: string;
  database: DatabaseStatus;
  storage: StorageStatus;
  dependencies: Record<string, BinaryToolStatus>;
}

export interface ModuleStatusItem {
  module_key: string;
  code: string;
  name: string;
  target_phase: string;
  status: 'active' | 'foundation' | 'planned' | string;
  summary: string;
}

export interface OverviewCounts {
  recordings: number;
  media_streams: number;
  frames_extracted: number;
  timeline_discontinuities: number;
  anomaly_findings: number;
  evidence_records: number;
  reports_generated: number;
  vendor_adapters: number;
}

export interface OverviewResponse {
  counts: OverviewCounts;
  modules: ModuleStatusItem[];
  supported_extensions: string[];
  generated_at: string;
}

export interface VendorAdapterResponse {
  adapter_key: string;
  vendor_name: string;
  display_name: string;
  format_version: string;
  supported_extensions: string[];
  support_status: string;
  is_active: boolean;
  description: string;
  limitations: string | null;
}

export interface RecordingSummary {
  id: string;
  original_filename: string;
  detected_format: string | null;
  file_size_bytes: number;
  duration_seconds: number | null;
  video_codec: string | null;
  audio_codec: string | null;
  sha256_hash: string;
  processing_status: string;
  created_at: string;
}

export interface EvidenceSummary {
  id: string;
  recording_id: string;
  original_filename: string;
  sha256_hash: string;
  media_format: string | null;
  integrity_status: string;
  ingested_at: string;
}
