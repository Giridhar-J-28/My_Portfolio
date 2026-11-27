import { Mail, FileDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { contacts } from '../data/contact';

const icons = {
  email: <Mail size={18} />,
  linkedin: <LinkedinIcon size={18} />,
  cv: <FileDown size={18} />,
  github: <GithubIcon size={18} />,
};

// The same four actions everywhere: hero column, footer, phone bar.
export default function ContactButtons({ keys = ['email', 'linkedin', 'cv', 'github'], className = '' }) {
  return (
    <div className={`contact-buttons ${className}`}>
      {keys.map((key, i) => {
        const { label, url } = contacts[key];
        const external = url.startsWith('http');
        return (
          <a
            key={key}
            href={url}
            className={i === 0 ? 'btn btn-primary' : 'btn'}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            {...(key === 'cv' && { download: true })}
          >
            {icons[key]}
            <span>{label}</span>
          </a>
        );
      })}
    </div>
  );
}
