import { Button } from './button';

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  return (
    <div className="flex items-center gap-2">
      <Button className="bg-slate-700" disabled={page <= 1}>Prev</Button>
      <span className="text-sm">{page} / {totalPages}</span>
      <Button className="bg-slate-700" disabled={page >= totalPages}>Next</Button>
    </div>
  );
}
