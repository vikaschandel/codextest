'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';

export function useJobs() {
  return useQuery({
    queryKey: ['jobs'],
    queryFn: async () => {
      const res = await apiClient.get('/mock/jobs');
      return res.data as { id: string; title: string; location: string }[];
    }
  });
}
