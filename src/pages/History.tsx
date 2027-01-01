import { useTranslation } from 'react-i18next';
import AboutMarinduque from '../components/home/AboutMarinduque';
import ProvinceFacts from '../components/home/ProvinceFacts';
import SEO from '../components/SEO';
import PageHeader from '../components/ui/PageHeader';

export default function History() {
  const { t } = useTranslation();
  return (
    <div lang="en">
      <SEO
        title="History and culture"
        description="The events that shaped Marinduque and the living traditions of its towns, from Pulang Lupa to the Moryonan."
      />
      <PageHeader
        title="History and culture"
        description="The events that shaped Marinduque and the traditions its communities carry on today."
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: 'History and culture' },
        ]}
      />
      <ProvinceFacts />
      <AboutMarinduque />
    </div>
  );
}
