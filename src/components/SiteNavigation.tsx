"use client";
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {BrandMark} from './Brand';
import {programs} from '@/lib/programs';
import {barePath} from '@/lib/paths';

/**
 * Site-wide header.
 *
 * This is the Professor Citachka study header, so it appears only inside the
 * Professor Citachka department: lesson routes, subject rooms and assessments.
 * It stays off the personal cookieheaven pages entirely: the homepages carry
 * their own row of section clouds, the collection pages have no study chrome,
 * the games have their own bar and the dashboard supplies its own sidebar.
 */
/* The game has its own page and its own bar; site navigation would be in the way. */
const GAME_ROUTES = new Set(["/game", "/es/game", "/ru/game"]);
const PERSONAL_COLLECTION_ROUTES = new Set(["/art", "/photography", "/music", "/prose"]);
const HOME_ROUTES = new Set(["/", "/es", "/ru"]);

export function SiteNavigation(){
 const path=barePath(usePathname());
 if(path==='/professorcitachka')return null;
 if(HOME_ROUTES.has(path))return null;
 if(GAME_ROUTES.has(path))return null;
 if(PERSONAL_COLLECTION_ROUTES.has(path))return null;
  return <header className="global-study-header">
  <Link href="/professorcitachka" className="global-brand" aria-label="Professor Citachka home"><BrandMark/><strong>Professor Citachka</strong></Link>
  <details className="all-departments"><summary>All departments</summary><nav aria-label="All subject navigation"><Link href="/professorcitachka">Professor’s Study</Link>{programs.map(p=><Link key={p.id} aria-current={path.includes('/'+p.id)?'page':undefined} href={`/subjects/${p.id}`}>{p.title}</Link>)}</nav></details>
 </header>;
}
