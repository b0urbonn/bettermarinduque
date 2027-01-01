import { Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { telHref } from '../../data/hotlines';

export function PhoneLink({ number }: { number: string }) {
  return (
    <a
      href={telHref(number)}
      className="btn btn-primary px-4 whitespace-nowrap tabular-nums"
    >
      <Phone size={17} className="shrink-0" aria-hidden="true" />
      {number}
    </a>
  );
}

export function MailLink({ email, name }: { email: string; name: string }) {
  const { t } = useTranslation();
  return (
    <a
      href={`mailto:${email}`}
      aria-label={t('government.emailOffice', { name })}
      className="btn btn-secondary px-4"
    >
      <Mail size={17} className="shrink-0" aria-hidden="true" />
      {t('government.email')}
    </a>
  );
}
