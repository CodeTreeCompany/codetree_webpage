// Contact form in a modal. The form is only downloaded the first time it is opened.
import { lazy, Suspense } from 'react';
import Modal from '../../common/ui/Modal';
import { useLang } from '../../../i18n/lang';

const ContactForm = lazy(() => import('./ContactForm'));

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const { t } = useLang();
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t({ es: 'Contáctanos', en: 'Contact us' })}>
      <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <ContactForm isModal onSuccess={onClose} />
      </Suspense>
    </Modal>
  );
};

export default ContactModal;
