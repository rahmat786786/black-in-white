export interface ImageState {
  file: File | null;
  previewUrl: string | null; // The base64 data URL for display
  base64Data: string | null; // The raw base64 string (no prefix) for API
  mimeType: string;
}

export enum ProcessStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ComparisonProps {
  original: string;
  processed: string;
}