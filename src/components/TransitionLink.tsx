'use client';

import Link, { type LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | 'href'> & {
    children: ReactNode;
  };

function isModifiedClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function normalizeHref(href: LinkProps['href']) {
  if (typeof href === 'string') {
    return href;
  }

  const pathname = href.pathname ?? '';
  const query = href.query
    ? `?${new URLSearchParams(href.query as Record<string, string>).toString()}`
    : '';
  const hash = href.hash ? `#${href.hash}` : '';

  return `${pathname}${query}${hash}`;
}

export default function TransitionLink({
  children,
  href,
  onClick,
  target,
  ...props
}: TransitionLinkProps) {
  const pathname = usePathname();
  const hrefString = normalizeHref(href);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      isModifiedClick(event) ||
      target === '_blank' ||
      hrefString.startsWith('#') ||
      hrefString.startsWith('mailto:') ||
      hrefString.startsWith('tel:')
    ) {
      return;
    }

    const targetUrl = new URL(hrefString, window.location.href);

    if (targetUrl.origin !== window.location.origin || targetUrl.pathname === pathname) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    window.dispatchEvent(
      new CustomEvent('apex:transition-navigate', {
        detail: {
          href: `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`,
        },
      })
    );
  };

  return (
    <Link href={href} target={target} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
