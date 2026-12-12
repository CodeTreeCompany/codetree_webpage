import LegalDoc, { type LegalText } from './LegalDoc';
import type { Pair } from '../../../i18n/lang';

const DOC: Pair<LegalText> = {
  es: {
    updated: 'Última actualización: Abril 2026',
    sections: [
      { title: '1. ¿Qué son las cookies?', body: ['Las cookies son pequeños archivos de texto que se almacenan en el dispositivo del usuario al visitar un sitio web. Estas permiten que el sitio funcione correctamente y mejoran la experiencia de navegación.'] },
      {
        title: '2. Tipo de cookies que utilizamos',
        body: [
          'En el sitio web de CodeTree, utilizamos únicamente cookies estrictamente necesarias, las cuales son esenciales para el funcionamiento básico del sitio. Estas cookies pueden incluir:',
          ['Gestión de sesiones de usuario', 'Seguridad del sitio web', 'Funcionamiento de formularios'],
        ],
      },
      {
        title: '3. Cookies que NO utilizamos',
        body: [
          'Para garantizar la privacidad de nuestros usuarios:',
          ['🚫 No utilizamos cookies de publicidad', '🚫 No utilizamos cookies de seguimiento o rastreo', '🚫 No utilizamos cookies de análisis con fines comerciales', '🚫 No realizamos perfiles de comportamiento'],
        ],
      },
      {
        title: '4. Finalidad de las cookies',
        body: [
          'Las cookies que utilizamos tienen como única finalidad:',
          ['Permitir el correcto funcionamiento del sitio web', 'Garantizar una navegación segura', 'Facilitar el uso de formularios de contacto'],
        ],
      },
      {
        title: '5. Gestión de cookies por el usuario',
        body: [
          'El usuario puede configurar su navegador para:',
          ['Bloquear cookies', 'Eliminar cookies almacenadas', 'Recibir notificaciones antes de que se almacenen'],
          'Sin embargo, deshabilitar cookies esenciales puede afectar el funcionamiento del sitio web.',
        ],
      },
      { title: '6. Cookies de terceros', body: ['Actualmente, CodeTree no utiliza cookies de terceros. En caso de que en el futuro se integren servicios externos (por ejemplo, mapas, videos o herramientas), esta política será actualizada para reflejar dichos cambios.'] },
      { title: '7. Actualizaciones de la Política de Cookies', body: ['CodeTree se reserva el derecho de modificar esta Política de Cookies en cualquier momento. Cualquier cambio será publicado en este sitio web.'] },
      { title: '8. Aceptación de la Política', body: ['Al continuar navegando en el sitio web, el usuario acepta el uso de cookies conforme a esta política.'] },
    ],
  },
  en: {
    updated: 'Last updated: April 2026',
    sections: [
      { title: '1. What are cookies?', body: ['Cookies are small text files stored on the user’s device when visiting a website. They allow the site to work properly and improve the browsing experience.'] },
      {
        title: '2. Cookies we use',
        body: [
          'On the CodeTree website we only use strictly necessary cookies, which are essential for the basic operation of the site. These cookies may include:',
          ['User session management', 'Website security', 'Form functionality'],
        ],
      },
      {
        title: '3. Cookies we do NOT use',
        body: [
          'To protect our users’ privacy:',
          ['🚫 We do not use advertising cookies', '🚫 We do not use tracking cookies', '🚫 We do not use analytics cookies for commercial purposes', '🚫 We do not build behavioural profiles'],
        ],
      },
      {
        title: '4. Purpose of cookies',
        body: [
          'The only purpose of the cookies we use is to:',
          ['Allow the website to work correctly', 'Ensure safe browsing', 'Make the contact forms work'],
        ],
      },
      {
        title: '5. Managing cookies',
        body: [
          'Users can set their browser to:',
          ['Block cookies', 'Delete stored cookies', 'Be notified before cookies are stored'],
          'However, disabling essential cookies may affect how the website works.',
        ],
      },
      { title: '6. Third-party cookies', body: ['CodeTree does not currently use third-party cookies. If external services (for example maps, videos or tools) are added in the future, this policy will be updated to reflect those changes.'] },
      { title: '7. Updates to the Cookie Policy', body: ['CodeTree reserves the right to change this Cookie Policy at any time. Any change will be published on this website.'] },
      { title: '8. Acceptance of the Policy', body: ['By continuing to browse the website, users accept the use of cookies in accordance with this policy.'] },
    ],
  },
};

const CookiesPolicy = () => <LegalDoc doc={DOC} />;

export default CookiesPolicy;
