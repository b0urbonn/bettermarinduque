import { useTranslation } from 'react-i18next';
import shore from '../assets/shore-header.jpg';
import GettingThere from '../components/home/GettingThere';
import SEO from '../components/SEO';
import PageHeader from '../components/ui/PageHeader';

export default function Visit() {
  const { t } = useTranslation();
  return (
    <div lang="en">
      <SEO
        title="Getting to Marinduque"
        description="How to reach Marinduque from Manila by bus and ferry through Lucena and Balanacan Port, and how to get around the island."
      />
      <PageHeader
        title="Getting to Marinduque"
        description="Most travelers arrive by sea from Lucena City in Quezon. The trip from Manila takes about six hours by bus and ferry."
        photo={shore}
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: 'Getting to Marinduque' },
        ]}
      />
      <GettingThere />
    </div>
  );
}
