import LegalDoc, { type LegalText } from './LegalDoc';
import type { Pair } from '../../../i18n/lang';

const DOC: Pair<LegalText> = {
  es: {
    updated: 'Última actualización: Diciembre 2026',
    sections: [
      { title: '1. Responsable del Tratamiento de Datos', body: ['La presente Política de Privacidad regula el tratamiento de los datos personales recopilados a través del sitio web de CodeTree (en adelante, "la empresa"). CodeTree es responsable del uso adecuado, confidencial y seguro de la información proporcionada por los usuarios.'] },
      {
        title: '2. Datos que Recopilamos',
        body: [
          'A través de nuestros formularios, podemos recopilar los siguientes datos personales:',
          ['Nombre completo', 'Correo electrónico', 'Número de teléfono', 'Información relacionada con la solicitud o proyecto'],
          'No solicitamos datos sensibles ni información innecesaria para nuestros servicios.',
          'También contamos las visitas de forma anónima para mejorar el sitio: página vista, sitio de procedencia, país, idioma, tipo de dispositivo y clics en los medios de contacto y proyectos. No usamos cookies para ello ni guardamos la dirección IP.',
        ],
      },
      {
        title: '3. Finalidad del Uso de los Datos',
        body: [
          'Los datos personales recopilados serán utilizados únicamente para las siguientes finalidades:',
          ['Contactar al usuario en respuesta a su solicitud', 'Brindar información sobre nuestros servicios', 'Atender consultas, cotizaciones o requerimientos específicos'],
          { note: 'Importante:', items: ['No utilizamos los datos para campañas de marketing', 'No enviamos publicidad no solicitada', 'No realizamos perfiles comerciales ni automatización de marketing'] },
        ],
      },
      {
        title: '4. No Venta ni Cesión de Datos',
        body: [
          'CodeTree no vende, alquila ni comparte datos personales con terceros. Los datos solo podrán ser divulgados en los siguientes casos:',
          ['Cuando sea requerido por una autoridad competente conforme a la ley', 'Cuando sea necesario para proteger derechos legales de la empresa'],
        ],
      },
      { title: '5. Conservación de los Datos', body: ['Los datos personales serán almacenados únicamente durante el tiempo necesario para cumplir con la finalidad para la cual fueron recopilados. Una vez cumplida dicha finalidad, los datos podrán ser eliminados de manera segura.'] },
      {
        title: '6. Seguridad de la Información',
        body: [
          'CodeTree implementa medidas técnicas y organizativas razonables para proteger los datos personales contra:',
          ['Acceso no autorizado', 'Pérdida o destrucción', 'Alteración indebida'],
          'Sin embargo, ningún sistema es completamente seguro, por lo que no se puede garantizar seguridad absoluta.',
        ],
      },
      {
        title: '7. Derechos del Usuario',
        body: [
          'El usuario tiene derecho a:',
          ['Solicitar acceso a sus datos personales', 'Solicitar corrección o actualización de sus datos', 'Solicitar la eliminación de sus datos'],
          'Para ejercer estos derechos, puede contactar a CodeTree a través de los medios disponibles en el sitio web.',
        ],
      },
      { title: '8. Transferencia Internacional de Datos', body: ['En caso de utilizar servicios tecnológicos (como hosting o correo electrónico), los datos podrían ser procesados fuera de Nicaragua. En estos casos, CodeTree se asegurará de que se mantengan estándares adecuados de protección de datos.'] },
      { title: '9. Cambios en la Política de Privacidad', body: ['CodeTree se reserva el derecho de modificar esta Política de Privacidad en cualquier momento. Las modificaciones serán publicadas en este mismo sitio web.'] },
      { title: '10. Aceptación de la Política', body: ['El uso del sitio web implica la aceptación de esta Política de Privacidad.'] },
      { title: '11. Contacto', body: ['Para consultas sobre esta Política de Privacidad o el tratamiento de sus datos personales, puede contactarnos a través de los canales oficiales disponibles en el sitio web.'] },
    ],
  },
  en: {
    updated: 'Last updated: December 2026',
    sections: [
      { title: '1. Data Controller', body: ['This Privacy Policy governs the processing of personal data collected through the CodeTree website (hereinafter, "the company"). CodeTree is responsible for the proper, confidential and secure use of the information provided by users.'] },
      {
        title: '2. Data We Collect',
        body: [
          'Through our forms, we may collect the following personal data:',
          ['Full name', 'Email address', 'Phone number', 'Information related to the request or project'],
          'We do not ask for sensitive data or information our services do not need.',
          'We also count visits anonymously to improve the site: page viewed, referring site, country, language, type of device, and clicks on contact channels and projects. We do not use cookies for this or store IP addresses.',
        ],
      },
      {
        title: '3. Purpose of Data Use',
        body: [
          'The personal data collected will be used only for the following purposes:',
          ['Contacting users in response to their request', 'Providing information about our services', 'Handling questions, quotes or specific requirements'],
          { note: 'Important:', items: ['We do not use the data for marketing campaigns', 'We do not send unsolicited advertising', 'We do not build commercial profiles or run marketing automation'] },
        ],
      },
      {
        title: '4. No Sale or Transfer of Data',
        body: [
          'CodeTree does not sell, rent or share personal data with third parties. Data may only be disclosed in the following cases:',
          ['When required by a competent authority in accordance with the law', 'When necessary to protect the company’s legal rights'],
        ],
      },
      { title: '5. Data Retention', body: ['Personal data will be stored only for as long as needed to fulfil the purpose for which it was collected. Once that purpose is fulfilled, the data may be securely deleted.'] },
      {
        title: '6. Information Security',
        body: [
          'CodeTree applies reasonable technical and organisational measures to protect personal data against:',
          ['Unauthorised access', 'Loss or destruction', 'Improper alteration'],
          'However, no system is completely secure, so absolute security cannot be guaranteed.',
        ],
      },
      {
        title: '7. User Rights',
        body: [
          'Users have the right to:',
          ['Request access to their personal data', 'Request correction or updating of their data', 'Request deletion of their data'],
          'To exercise these rights, you can contact CodeTree through the channels available on the website.',
        ],
      },
      { title: '8. International Data Transfers', body: ['When technology services (such as hosting or email) are used, data may be processed outside Nicaragua. In those cases, CodeTree will make sure adequate data-protection standards are maintained.'] },
      { title: '9. Changes to the Privacy Policy', body: ['CodeTree reserves the right to change this Privacy Policy at any time. Changes will be published on this website.'] },
      { title: '10. Acceptance of the Policy', body: ['Using the website implies acceptance of this Privacy Policy.'] },
      { title: '11. Contact', body: ['For questions about this Privacy Policy or the processing of your personal data, you can contact us through the official channels available on the website.'] },
    ],
  },
};

const PrivacyPolicy = () => <LegalDoc doc={DOC} />;

export default PrivacyPolicy;
