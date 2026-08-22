/**
 * Storage Service Abstraction Layer for CampusFind AI
 *
 * Provides a unified interface for image uploads, validations, and deletions.
 * In demo mode, this encodes images into local browser base64 data URLs.
 * In production, this can be seamlessly replaced with an AWS S3, Cloudinary,
 * or Firebase Storage client without modifying UI components.
 */

export interface UploadResult {
  url: string;
  fileId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface StorageService {
  validateImage(file: File): ValidationResult;
  uploadImage(file: File): Promise<UploadResult>;
  deleteImage(fileId: string): Promise<boolean>;
}

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
];

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

class BrowserStorageService implements StorageService {
  /**
   * Validates file mime type and file size.
   */
  validateImage(file: File): ValidationResult {
    if (!file) {
      return { valid: false, error: 'No file selected.' };
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type.toLowerCase())) {
      return {
        valid: false,
        error: `Unsupported file format (${file.type || 'unknown'}). Please upload a JPEG, PNG, WebP, or GIF image.`,
      };
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      return {
        valid: false,
        error: `File is too large (${sizeMB} MB). Maximum allowed image size is 5.0 MB.`,
      };
    }

    return { valid: true };
  }

  /**
   * Uploads an image by reading it into a local base64 Data URL.
   */
  async uploadImage(file: File): Promise<UploadResult> {
    const validation = this.validateImage(file);
    if (!validation.valid) {
      throw new Error(validation.error || 'Invalid image file.');
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const fileId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          resolve({
            url: reader.result,
            fileId,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
          });
        } else {
          reject(new Error('Failed to read image buffer.'));
        }
      };

      reader.onerror = () => {
        reject(new Error('Error reading image file from disk.'));
      };

      reader.readAsDataURL(file);
    });
  }

  /**
   * Simulates remote image deletion.
   */
  async deleteImage(fileId: string): Promise<boolean> {
    // In local demo mode, cleanup is instant
    return true;
  }
}

// Global Storage Singleton
export const storageService: StorageService = new BrowserStorageService();
