import React, { useRef, useState } from 'react';
import { Camera, RotateCcw, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface EditablePhotoProps {
  slotId: string;
  slotLabel: string;
  defaultSrc: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditablePhoto({
  slotId,
  slotLabel,
  defaultSrc,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: EditablePhotoProps) {
  const { editPhotosMode, photoOverrides, setPhotoOverride, resetPhotoSlot } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const override = photoOverrides[slotId];
  const activeSrc = override?.dataUrl ?? defaultSrc;
  const isCustom = Boolean(override);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        setPhotoOverride(slotId, {
          dataUrl: reader.result,
          fileName: file.name,
          updatedAt: new Date().toISOString(),
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={`relative overflow-hidden bg-[#071F42] ${className}`}>
      {!imgError ? (
        <img
          src={activeSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#071F42] via-[#0B3D91] to-[#008FD5] text-white p-6 text-center">
          <ImageIcon className="w-8 h-8 opacity-80 mb-3" aria-hidden="true" />
          <p className="text-sm font-medium">{slotLabel}</p>
          <p className="text-xs text-[#EAF6FF]/80 mt-1">
            Editable placeholder ready for your original Sri Lanka photograph
          </p>
        </div>
      )}

      {editPhotosMode && (
        <div
          className="absolute inset-0 z-20 bg-[#071F42]/55 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-[#FF9F1C]"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-xs font-medium text-[#EAF6FF] mb-2 max-w-[220px] truncate">
            {isCustom ? `Custom: ${override.fileName}` : `Photo Slot: ${slotLabel}`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              {isCustom ? 'Change Photo' : 'Upload Your Photo'}
            </button>
            {isCustom && (
              <button
                type="button"
                onClick={() => resetPhotoSlot(slotId)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/95 text-[#071F42] rounded-md hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            aria-label={`Upload original photograph for ${slotLabel}`}
          />
        </div>
      )}
    </div>
  );
}
