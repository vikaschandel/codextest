'use client';

import { useState } from 'react';
import { Input } from './input';

export function FileUploader({ accept, maxMb = 5 }: { accept: string; maxMb?: number }) {
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  const onChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > maxMb * 1024 * 1024) {
      setError(`File too large. Max ${maxMb}MB.`);
      return;
    }
    setError('');
    setFileName(file.name);
  };

  return (
    <div className="space-y-2">
      <Input type="file" accept={accept} onChange={onChange} aria-label="File uploader" />
      {fileName && <p className="text-xs text-slate-600">Preview: {fileName}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
