import { ProfileForm } from '@/components/forms/profile-form';
import { FileUploader } from '@/components/ui/file-uploader';
import { Tabs } from '@/components/ui/tabs';

export default function CandidatePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Candidate Dashboard</h1>
      <Tabs items={[{ key: 'profile', label: 'Profile Builder', content: <ProfileForm /> }, { key: 'resume', label: 'Resume Upload', content: <FileUploader accept=".pdf,.doc,.docx" /> }]} />
    </div>
  );
}
