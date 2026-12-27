import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Building2,
  ClipboardList,
  LogOut,
  Mail,
  Save,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui';
import { ROUTES, STORAGE_KEYS } from '@/config';
import { useAuth, useDocumentTitle, useLocalStorage } from '@/hooks';
import type { SavedDraftRecord, SubmittedComplaint } from '@/types';
import { formatDate } from '@/utils/formatters';

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfilePage() {
  useDocumentTitle('Profile');

  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [savedTopicIds] = useLocalStorage<string[]>(STORAGE_KEYS.savedTopicIds, []);
  const [savedScenarioIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedScenarioIds,
    [],
  );
  const [drafts] = useLocalStorage<SavedDraftRecord[]>(STORAGE_KEYS.draftComplaints, []);
  const [submissions] = useLocalStorage<SubmittedComplaint[]>(
    STORAGE_KEYS.submittedComplaints,
    [],
  );

  const [name, setName] = useState(user?.name ?? '');
  const [unitNumber, setUnitNumber] = useState(user?.unitNumber ?? '');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  if (!user) return null;

  const handleSaveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);
    setIsSaving(true);

    try {
      await updateProfile({ name, unitNumber });
      setStatusMessage('Profile details updated.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate(ROUTES.home, { replace: true });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Your Profile"
        description="Manage your Fixora resident information and view your saved activity."
        actions={
          <Button
            variant="outline"
            leftIcon={<LogOut className="h-4 w-4" aria-hidden="true" />}
            onClick={handleSignOut}
          >
            Sign out
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Account Overview */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-lg font-semibold text-white">
                {getInitials(user.name) || 'FX'}
              </div>
              <div className="min-w-0">
                <CardTitle className="truncate">{user.name}</CardTitle>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge tone="brand" dot>
                    {user.role}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    Member since {formatDate(user.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <span className="truncate">{user.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Building2 className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <span>{user.unitNumber || 'Apartment unit not set yet'}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span className="text-xs text-slate-600">
                Signed in with protected route access
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile Form */}
        <Card className="lg:col-span-7">
          <form onSubmit={handleSaveProfile} noValidate>
            <CardHeader>
              <CardTitle>Update Profile Details</CardTitle>
              <CardDescription>
                Keep your name and apartment unit handy for future complaint drafts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {statusMessage && (
                <Alert tone="success" title="Saved">
                  {statusMessage}
                </Alert>
              )}
              {errorMessage && (
                <Alert tone="danger" title="Update failed">
                  {errorMessage}
                </Alert>
              )}
              <Input
                label="Full Name"
                leftIcon={<UserIcon className="h-4 w-4" aria-hidden="true" />}
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
              <Input
                label="Apartment Unit"
                placeholder="e.g., Block B, Unit 204"
                leftIcon={<Building2 className="h-4 w-4" aria-hidden="true" />}
                value={unitNumber}
                onChange={(event) => setUnitNumber(event.target.value)}
              />
            </CardContent>
            <CardFooter>
              <Button
                type="submit"
                isLoading={isSaving}
                leftIcon={<Save className="h-4 w-4" aria-hidden="true" />}
              >
                Save changes
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>

      {/* Personal Activity Summary */}
      <section aria-labelledby="profile-activity" className="space-y-4">
        <h2 id="profile-activity" className="text-lg font-semibold text-slate-900">
          Your Fixora Activity
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link to={ROUTES.collections} className="group block">
            <Card interactive className="p-4">
              <Bookmark className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
                {savedTopicIds.length}
              </p>
              <p className="text-xs font-medium text-slate-600">Saved topics</p>
            </Card>
          </Link>
          <Link to={ROUTES.collections} className="group block">
            <Card interactive className="p-4">
              <ClipboardList className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
                {savedScenarioIds.length}
              </p>
              <p className="text-xs font-medium text-slate-600">Saved examples</p>
            </Card>
          </Link>
          <Link to={ROUTES.tracking} className="group block">
            <Card interactive className="p-4">
              <ClipboardList className="h-4 w-4 text-amber-700" aria-hidden="true" />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
                {drafts.length}
              </p>
              <p className="text-xs font-medium text-slate-600">Saved drafts</p>
            </Card>
          </Link>
          <Link to={ROUTES.tracking} className="group block">
            <Card interactive className="p-4">
              <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
                {submissions.length}
              </p>
              <p className="text-xs font-medium text-slate-600">Submitted reports</p>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
}
