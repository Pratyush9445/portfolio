import type { ComponentProps, MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { scrollToId } from '../../hooks/useLenis';

type Props = Omit<ComponentProps<'a'>, 'href'> & { href?: string };

/** Router link for pages, smooth scroll for sections, plain anchor for files and other sites. */
export function SmartLink({ href = '', onClick, ...rest }: Props) {
  const { pathname } = useLocation();
  const isFile = /\.\w+$/.test(href);
  if (!href.startsWith('/') || isFile) return <a href={href} onClick={onClick} {...rest} />;

  const [path, hash] = href.split('#');
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (hash && path === pathname && scrollToId(hash)) {
      e.preventDefault();
      if (!__SINGLE_FILE__) history.replaceState(history.state, '', hash === 'home' ? '/' : href);
    }
  };
  return <Link to={href} onClick={handle} {...rest} />;
}
