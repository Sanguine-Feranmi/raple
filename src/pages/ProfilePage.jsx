import PageHeader from '../components/ui/PageHeader';
import ProfileHero from '../components/profile/ProfileHero';
import ProfileInfo from '../components/profile/ProfileInfo';
import ProfileBiography from '../components/profile/ProfileBiography';
import ProfileStatistics from '../components/profile/ProfileStatistics';
import ProfileActivity from '../components/profile/ProfileActivity';

export default function ProfilePage() {
  return (
    <div>
      <PageHeader title="Profile" breadcrumb={['Home', 'Pages', 'Profile']} />
      <ProfileHero />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div className="space-y-4">
          <ProfileInfo />
          <ProfileBiography />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <ProfileStatistics />
          <ProfileActivity />
        </div>
      </div>
    </div>
  );
}
