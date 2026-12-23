// Datos públicos del pueblo. Todo lo que está aquí lo puede leer cualquiera: no pongas claves secretas.
export const CONFIG = {
  dueno: 'Juan David',
  correo: 'tecnologyofjota@gmail.com',
  whatsapp: '56974464827',
  portafolio: 'https://juan-david-idarraga.github.io/',
  github: 'https://github.com/Juan-David-Idarraga',
  linkedin: 'https://www.linkedin.com/in/juan-david-idarraga-11088b387/',
  // Dirección de un formulario (Formspree u otro que acepte JSON). Si queda vacía, los mensajes salen por WhatsApp o correo.
  formulario: '',
  // Parte pública de la llave del dueño. Se crea en la Aduana. Mientras esté vacía, el puente queda abierto para todos.
  llavePublica: '',
  // Códigos de pasaportes que ya no valen.
  revocados: [],
};
