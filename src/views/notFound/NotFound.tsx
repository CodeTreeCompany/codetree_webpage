import { useLang } from '../../i18n/lang';

const NotFound = () => {
  const { t } = useLang();
  return (
    <div className="container" style={{ minHeight: '60vh', display: 'grid', placeContent: 'center', textAlign: 'center' }}>
      <h1>404</h1>
      <p>{t({ es: 'No encontramos esta página.', en: 'We could not find this page.' })}</p>
      <a href="/">{t({ es: 'Volver al inicio', en: 'Back to home' })}</a>
    </div>
  );
};

export default NotFound;
