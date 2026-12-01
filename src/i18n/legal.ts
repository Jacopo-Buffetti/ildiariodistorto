type LegalSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  after?: string[];
};
type LegalText = { updated: string; sections: LegalSection[] };
export const legal: Record<
  "es" | "en",
  Record<"privacy" | "terms", LegalText>
> = {
  es: {
    privacy: {
      updated: "Última actualización: 14 de mayo de 2026",
      sections: [
        {
          heading: "Responsable del tratamiento",
          paragraphs: [
            "El responsable del tratamiento de los datos es:",
            "Jacopo Buffetti",
            "Correo electrónico: jacopo.buffetti@gmail.com",
          ],
        },
        {
          heading: "Datos recopilados",
          paragraphs: [
            "El sitio puede recopilar algunos datos personales necesarios para el funcionamiento del área privada y la seguridad del servicio.",
            "Los datos tratados pueden incluir:",
          ],
          list: [
            "dirección de correo electrónico utilizada como nombre de usuario;",
            "contraseña de acceso (almacenada de forma protegida y no legible);",
            "datos técnicos de navegación generados automáticamente por el servidor, como la dirección IP, el agente de usuario, la fecha y la hora de las solicitudes.",
          ],
        },
        {
          heading: "Finalidades del tratamiento",
          paragraphs: ["Los datos se tratan exclusivamente para:"],
          list: [
            "permitir el acceso al área privada;",
            "garantizar la seguridad del sitio;",
            "prevenir accesos no autorizados o actividades abusivas;",
            "asegurar el correcto funcionamiento técnico del servicio.",
          ],
        },
        {
          heading: "Base jurídica del tratamiento",
          paragraphs: [
            "El tratamiento de los datos se basa en el interés legítimo del responsable en la gestión y la seguridad del sitio y del área privada.",
          ],
        },
        {
          heading: "Forma de almacenamiento",
          paragraphs: [
            "Las contraseñas no se almacenan en texto plano, sino mediante sistemas seguros de hash.",
            "Los datos se conservan con medidas técnicas adecuadas para reducir el riesgo de acceso no autorizado, pérdida o divulgación.",
          ],
        },
        {
          heading: "Alojamiento y servicios técnicos",
          paragraphs: [
            "El sitio está alojado en Vercel, que puede tratar los datos técnicos necesarios para la prestación del servicio.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "El sitio utiliza exclusivamente cookies técnicas necesarias para el funcionamiento de la autenticación y de la sesión del usuario.",
            "No se utilizan cookies de perfilado ni publicitarias.",
          ],
        },
        {
          heading: "Conservación de los datos",
          paragraphs: [
            "Los datos se conservan durante el tiempo necesario para el funcionamiento del área privada o hasta que el usuario solicite su eliminación.",
          ],
        },
        {
          heading: "Derechos del usuario",
          paragraphs: ["Los usuarios pueden solicitar:"],
          list: [
            "acceso a sus datos;",
            "rectificación;",
            "eliminación;",
            "limitación del tratamiento en los casos previstos por la normativa.",
          ],
          after: [
            "Las solicitudes pueden enviarse a la dirección de correo electrónico indicada anteriormente.",
          ],
        },
        {
          heading: "Cambios en esta política",
          paragraphs: [
            "Esta Política de privacidad puede actualizarse en cualquier momento. Los cambios se publicarán en esta página.",
          ],
        },
      ],
    },
    terms: {
      updated: "Última actualización: 14 de mayo de 2026",
      sections: [
        {
          heading: "1. Aceptación de los términos",
          paragraphs: [
            "Al acceder y utilizar el sitio «Il Diario Distorto», el usuario acepta estos Términos y condiciones. Si no acepta los términos, se le invita a no utilizar el sitio.",
          ],
        },
        {
          heading: "2. Descripción del servicio",
          paragraphs: [
            "El sitio «Il Diario Distorto» es un proyecto personal que reúne relatos, reflexiones y poemas. Algunas secciones del sitio pueden estar disponibles únicamente a través del área privada.",
          ],
        },
        {
          heading: "3. Acceso al área privada",
          paragraphs: [
            "El acceso al área privada está reservado exclusivamente a los usuarios autorizados por el titular del sitio. Las credenciales son creadas directamente por el titular y no se contempla el registro público.",
            "El usuario es responsable de la confidencialidad de sus credenciales y se compromete a no compartirlas con terceros.",
          ],
        },
        {
          heading: "4. Uso del sitio",
          paragraphs: [
            "El usuario se compromete a utilizar el sitio de manera correcta y legal y a no:",
          ],
          list: [
            "intentar acceder sin autorización;",
            "comprometer el funcionamiento del sitio;",
            "utilizar el sitio con fines ilícitos o perjudiciales;",
            "interferir con la seguridad del servicio.",
          ],
        },
        {
          heading: "5. Propiedad del contenido y derechos de autor",
          paragraphs: [
            "Todos los contenidos del sitio «Il Diario Distorto», incluidos textos, relatos, poemas y cualquier otro material original, son propiedad exclusiva del titular del sitio, salvo indicación contraria.",
            "Los contenidos están protegidos por la normativa vigente sobre derechos de autor.",
            "No se permite la copia, reproducción, distribución, publicación ni ningún otro uso, total o parcial, de los contenidos sin autorización explícita y previa del titular.",
            "Solo se permite la consulta personal de los contenidos dentro del sitio.",
          ],
        },
        {
          heading: "6. Limitación de responsabilidad",
          paragraphs: [
            "El titular no garantiza que el sitio esté siempre disponible, libre de interrupciones o exento de errores técnicos.",
            "El sitio se ofrece «tal como está», sin garantías de ningún tipo.",
          ],
        },
        {
          heading: "7. Cambios en los términos",
          paragraphs: [
            "El titular se reserva el derecho de modificar estos Términos y condiciones en cualquier momento. Los cambios se publicarán en esta página.",
          ],
        },
        {
          heading: "8. Contacto",
          paragraphs: [
            "Para cualquier solicitud, puedes contactar al titular del sitio:",
            "jacopo.buffetti@gmail.com",
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      updated: "Last updated: 14 May 2026",
      sections: [
        {
          heading: "Data controller",
          paragraphs: [
            "The data controller is:",
            "Jacopo Buffetti",
            "Email: jacopo.buffetti@gmail.com",
          ],
        },
        {
          heading: "Data collected",
          paragraphs: [
            "The site may collect some personal data necessary for the operation of the private area and the security of the service.",
            "The data processed may include:",
          ],
          list: [
            "email address used as a username;",
            "login password (stored in a protected, unreadable form);",
            "technical browsing data automatically generated by the server, such as IP address, user agent, and the date and time of requests.",
          ],
        },
        {
          heading: "Purposes of processing",
          paragraphs: ["Data is processed exclusively to:"],
          list: [
            "enable access to the private area;",
            "ensure the security of the site;",
            "prevent unauthorised access or abusive activity;",
            "ensure the proper technical operation of the service.",
          ],
        },
        {
          heading: "Legal basis for processing",
          paragraphs: [
            "Data processing is based on the controller’s legitimate interest in managing and securing the site and its private area.",
          ],
        },
        {
          heading: "Storage methods",
          paragraphs: [
            "Passwords are not stored in plain text, but using secure hashing systems.",
            "Data is stored using appropriate technical measures to reduce the risk of unauthorised access, loss or disclosure.",
          ],
        },
        {
          heading: "Hosting and technical services",
          paragraphs: [
            "The site is hosted by Vercel, which may process technical data necessary for providing the service.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "The site uses only technical cookies necessary for authentication and user sessions.",
            "No profiling or advertising cookies are used.",
          ],
        },
        {
          heading: "Data retention",
          paragraphs: [
            "Data is retained for as long as necessary for the operation of the private area or until the user requests deletion.",
          ],
        },
        {
          heading: "User rights",
          paragraphs: ["Users may request:"],
          list: [
            "access to their data;",
            "rectification;",
            "deletion;",
            "restriction of processing in the cases provided for by applicable law.",
          ],
          after: ["Requests may be sent to the email address indicated above."],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "This Privacy Policy may be updated at any time. Changes will be published on this page.",
          ],
        },
      ],
    },
    terms: {
      updated: "Last updated: 14 May 2026",
      sections: [
        {
          heading: "1. Acceptance of the terms",
          paragraphs: [
            "By accessing and using the website ‘Il Diario Distorto’, the user accepts these Terms and Conditions. If the user does not accept the terms, they are asked not to use the site.",
          ],
        },
        {
          heading: "2. Description of the service",
          paragraphs: [
            "‘Il Diario Distorto’ is a personal project featuring stories, reflections and poems. Some sections of the site may be accessible only through the private area.",
          ],
        },
        {
          heading: "3. Access to the private area",
          paragraphs: [
            "Access to the private area is restricted exclusively to users authorised by the site owner. Credentials are created directly by the owner and public registration is not available.",
            "The user is responsible for keeping their credentials confidential and agrees not to share them with third parties.",
          ],
        },
        {
          heading: "4. Use of the site",
          paragraphs: [
            "The user agrees to use the site properly and lawfully and not to:",
          ],
          list: [
            "attempt unauthorised access;",
            "compromise the operation of the site;",
            "use the site for unlawful or harmful purposes;",
            "interfere with the security of the service.",
          ],
        },
        {
          heading: "5. Content ownership and copyright",
          paragraphs: [
            "All content on ‘Il Diario Distorto’, including texts, stories, poems and any other original material, is the exclusive property of the site owner, unless otherwise stated.",
            "The content is protected by applicable copyright law.",
            "Copying, reproduction, distribution, publication or any other use of the content, in whole or in part, is not permitted without the owner’s explicit prior authorisation.",
            "Only personal viewing of the content within the site is permitted.",
          ],
        },
        {
          heading: "6. Limitation of liability",
          paragraphs: [
            "The owner does not guarantee that the site will always be available, uninterrupted or free from technical errors.",
            "The site is provided ‘as is’, without warranties of any kind.",
          ],
        },
        {
          heading: "7. Changes to the terms",
          paragraphs: [
            "The owner reserves the right to amend these Terms and Conditions at any time. Changes will be published on this page.",
          ],
        },
        {
          heading: "8. Contact",
          paragraphs: [
            "For any enquiries, the site owner can be contacted at:",
            "jacopo.buffetti@gmail.com",
          ],
        },
      ],
    },
  },
};
