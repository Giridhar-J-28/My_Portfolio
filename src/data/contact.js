// The CV lives in the project root; importing it makes Vite copy it into the build.
import cvUrl from '../../Giridhar J Resume.pdf?url';

export const contacts = {
  email: { label: 'Email me', url: 'mailto:giridharjambunathan28@gmail.com' },
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/giridhar-jambunathan-2176b637b/' },
  cv: { label: 'Download CV', url: cvUrl, download: 'Giridhar-Jambunathan-CV.pdf' },
  github: { label: 'GitHub', url: 'https://github.com/Giridhar-J-28' },
};
