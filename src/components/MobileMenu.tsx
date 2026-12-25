import { Button } from '@astryxdesign/core/Button';
import { Drawer } from '@astryxdesign/core/Drawer';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Download } from 'lucide-react';
import { X } from 'lucide-react';
import { navigation, siteConfig } from '../config/siteConfig';
import { SmartLink } from './ui/SmartLink';

interface Props { isOpen: boolean; onOpenChange: (open: boolean) => void; active: string | null }

const extra = [{ href: '/blog', label: 'Writing' }];

export default function MobileMenu({ isOpen, onOpenChange, active }: Props) {
  const close = () => onOpenChange(false);
  const links = [...navigation.map((n) => ({ href: `/#${n.id}`, label: n.label, id: n.id as string })), ...extra.map((e) => ({ ...e, id: e.href }))];
  return (
    <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label="Menu" width={360} padding={0}>
      <div className="flex min-h-full flex-col">
        <div className="flex justify-end p-3">
          <IconButton label="Close menu" variant="ghost" icon={<X size={18} />} onClick={close} />
        </div>
        <ul className="flex-1 border-t border-border">
          {links.map((link) => (
            <li key={link.id} className="border-b border-border">
              {/* Close first: the page behind the drawer cannot scroll while it is open. */}
              <SmartLink href={link.href} onClick={close} aria-current={active === link.id ? 'true' : undefined} className={`block px-5 py-4 text-xl tracking-tight ${active === link.id ? 'text-primary' : 'text-secondary'}`}>
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
        <div className="p-5">
          <Button label="Download resume" variant="primary" size="lg" width="100%" href={siteConfig.resume} icon={<Download size={16} />} {...{ download: '' }} />
        </div>
      </div>
    </Drawer>
  );
}
