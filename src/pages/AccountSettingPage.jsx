import PageHeader from '../components/ui/PageHeader';
import { PhotoUploadCard, BannerUploadCard } from '../components/settings/PhotoUploadCard';
import BasicInfoCard from '../components/settings/BasicInfoCard';
import PrivateInfoCard from '../components/settings/PrivateInfoCard';
import SocialAccountCard from '../components/settings/SocialAccountCard';
import ContactInfoCard from '../components/settings/ContactInfoCard';
import ChangePasswordCard from '../components/settings/ChangePasswordCard';
import AdvanceSettingCard from '../components/settings/AdvanceSettingCard';
import PricingPlansCard from '../components/settings/PricingPlansCard';

export default function AccountSettingPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="Account Setting" breadcrumb={['Home', 'Label', 'Profile', 'Account Setting']} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <PhotoUploadCard />
        <BannerUploadCard />
        <BasicInfoCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <PrivateInfoCard />
        <SocialAccountCard />
        <ContactInfoCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChangePasswordCard />
        <AdvanceSettingCard />
        <PricingPlansCard />
      </div>
    </div>
  );
}
