import LegalDoc, { type LegalText } from './LegalDoc';
import type { Pair } from '../../../i18n/lang';

const DOC: Pair<LegalText> = {
  es: {
    updated: 'Última actualización: Abril 2026',
    sections: [
      { title: '1. Información General', body: ['Bienvenido al sitio web de CodeTree. Al acceder y utilizar este sitio web, usted acepta cumplir con los presentes Términos y Condiciones, así como con todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguno de estos términos, le recomendamos no utilizar este sitio.'] },
      { title: '2. Objeto del Sitio Web', body: ['El presente sitio web tiene como finalidad proporcionar información sobre los servicios tecnológicos ofrecidos por CodeTree, incluyendo desarrollo de software, automatización, inteligencia artificial y soluciones SaaS, así como facilitar el contacto y solicitud de cotizaciones por parte de los usuarios.'] },
      {
        title: '3. Uso del Sitio Web',
        body: [
          'El usuario se compromete a utilizar el sitio web de manera adecuada y a no realizar actividades que puedan:',
          ['Dañar, sobrecargar o deteriorar el funcionamiento del sitio', 'Intentar acceder a áreas restringidas sin autorización', 'Introducir virus o cualquier otro código malicioso', 'Utilizar la información del sitio con fines ilícitos'],
        ],
      },
      { title: '4. Propiedad Intelectual', body: ['Todos los contenidos del sitio web, incluyendo textos, diseños, logotipos, imágenes, código fuente y elementos gráficos, son propiedad de CodeTree o cuentan con licencias de uso, y están protegidos por las leyes de propiedad intelectual. Queda prohibida su reproducción, distribución o modificación sin autorización previa y por escrito.'] },
      {
        title: '5. Servicios y Cotizaciones',
        body: [
          'Los servicios ofrecidos a través del sitio web pueden variar en precio dependiendo de los requerimientos específicos de cada proyecto. Las cotizaciones generadas mediante formularios o contacto directo:',
          ['No constituyen una oferta vinculante', 'Están sujetas a evaluación técnica', 'Pueden modificarse según alcance, tiempo y recursos requeridos'],
        ],
      },
      {
        title: '6. Plataformas SaaS',
        body: [
          'CodeTree puede ofrecer productos bajo el modelo SaaS (Software como Servicio), los cuales pueden incluir:',
          ['Planes de suscripción', 'Funcionalidades específicas según el plan contratado', 'Condiciones adicionales de uso'],
          'El uso de estos servicios estará sujeto a términos específicos que serán proporcionados al momento de la contratación.',
        ],
      },
      {
        title: '7. Limitación de Responsabilidad',
        body: [
          'CodeTree no garantiza que el sitio web esté libre de errores o interrupciones, aunque se esfuerza por mantener su disponibilidad y correcto funcionamiento. No se responsabiliza por:',
          ['Daños derivados del uso del sitio web', 'Pérdida de información', 'Interrupciones del servicio'],
        ],
      },
      { title: '8. Enlaces a Terceros', body: ['El sitio web puede contener enlaces a sitios externos. CodeTree no se responsabiliza por el contenido, políticas o prácticas de dichos sitios.'] },
      { title: '9. Protección de Datos', body: ['El uso de datos personales se rige por nuestra Política de Privacidad. Al utilizar el sitio, el usuario acepta el tratamiento de sus datos conforme a dicha política.'] },
      { title: '10. Modificaciones', body: ['CodeTree se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento. Las modificaciones entrarán en vigor desde su publicación en el sitio web.'] },
      { title: '11. Legislación Aplicable', body: ['Estos Términos y Condiciones se rigen por las leyes aplicables en la jurisdicción correspondiente a la operación de CodeTree.'] },
      { title: '12. Contacto', body: ['Para cualquier consulta relacionada con estos Términos y Condiciones, puede contactarnos a través de los canales disponibles en el sitio web.'] },
    ],
  },
  en: {
    updated: 'Last updated: April 2026',
    sections: [
      { title: '1. General Information', body: ['Welcome to the CodeTree website. By accessing and using this website, you agree to comply with these Terms and Conditions and with all applicable laws and regulations. If you do not agree with any of these terms, we recommend that you do not use this site.'] },
      { title: '2. Purpose of the Website', body: ['This website aims to provide information about the technology services offered by CodeTree, including software development, automation, artificial intelligence and SaaS solutions, and to make it easy for users to get in touch and request quotes.'] },
      {
        title: '3. Use of the Website',
        body: [
          'Users agree to use the website appropriately and not to carry out activities that may:',
          ['Damage, overload or impair the operation of the site', 'Attempt to access restricted areas without authorisation', 'Introduce viruses or any other malicious code', 'Use the site’s information for unlawful purposes'],
        ],
      },
      { title: '4. Intellectual Property', body: ['All content on the website, including text, designs, logos, images, source code and graphic elements, is owned by CodeTree or used under licence, and is protected by intellectual property laws. Reproduction, distribution or modification without prior written authorisation is prohibited.'] },
      {
        title: '5. Services and Quotes',
        body: [
          'Prices for the services offered through the website may vary depending on the specific requirements of each project. Quotes generated through forms or direct contact:',
          ['Are not a binding offer', 'Are subject to technical assessment', 'May change according to the scope, time and resources required'],
        ],
      },
      {
        title: '6. SaaS Platforms',
        body: [
          'CodeTree may offer products under the SaaS (Software as a Service) model, which may include:',
          ['Subscription plans', 'Specific features depending on the plan purchased', 'Additional terms of use'],
          'Use of these services will be subject to specific terms provided at the time of purchase.',
        ],
      },
      {
        title: '7. Limitation of Liability',
        body: [
          'CodeTree does not guarantee that the website will be free of errors or interruptions, although it strives to keep it available and working correctly. CodeTree is not liable for:',
          ['Damage arising from the use of the website', 'Loss of information', 'Service interruptions'],
        ],
      },
      { title: '8. Third-party Links', body: ['The website may contain links to external sites. CodeTree is not responsible for the content, policies or practices of those sites.'] },
      { title: '9. Data Protection', body: ['The use of personal data is governed by our Privacy Policy. By using the site, users accept the processing of their data in accordance with that policy.'] },
      { title: '10. Changes', body: ['CodeTree reserves the right to change these Terms and Conditions at any time. Changes take effect when they are published on the website.'] },
      { title: '11. Governing Law', body: ['These Terms and Conditions are governed by the laws applicable in the jurisdiction where CodeTree operates.'] },
      { title: '12. Contact', body: ['For any questions about these Terms and Conditions, you can contact us through the channels available on the website.'] },
    ],
  },
};

const TermsAndConditions = () => <LegalDoc doc={DOC} />;

export default TermsAndConditions;
