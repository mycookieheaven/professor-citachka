import {expect,it,vi} from 'vitest';
import {render,screen,within} from '@testing-library/react';
import Page from '@/app/learn/[subject]/[topic]/page';
import {allTopics,getProgram,programs} from '@/lib/programs';
import {courseReadings} from '@/lib/course-readings';
import {emptyProgress,completeTopic,STORAGE_KEY} from '@/lib/progress';
vi.mock('next/navigation',()=>({useRouter:()=>({push:vi.fn()}),notFound:()=>{throw new Error('NOT_FOUND');}}));

const departments = ['chemistry','statistics','adhd-autism'] as const;

it('gives every lesson in the two newest departments a cited reading with a usable link',()=>{
 for(const subject of departments){
  const program=getProgram(subject)!;
  for(const topic of allTopics(program)){
   const readings=courseReadings[`${subject}/${topic.id}`];
   expect(readings, `${subject}/${topic.id} has no entry`).toBeTruthy();
   expect(readings.length).toBeGreaterThan(0);
   for(const reading of readings){
    expect(reading.url).toMatch(/^https:\/\/\S+$/);
    expect(reading.title.length).toBeGreaterThan(10);
    expect(reading.note.trim().length).toBeGreaterThanOrEqual(40);
   }
  }
 }
 // No orphan entries pointing at lessons that do not exist.
 const keys=new Set(programs.filter(p=>departments.includes(p.id as typeof departments[number])).flatMap(p=>allTopics(p).map(t=>`${p.id}/${t.id}`)));
 for(const key of Object.keys(courseReadings)) expect(keys.has(key), `stray reading key ${key}`).toBe(true);
});

it('renders the reading list on the first and last lesson of both departments',async()=>{
 for(const [subject,topicId] of [['chemistry','01'],['statistics','12'],['chemistry','60'],['statistics','60'],['chemistry','61'],['statistics','70'],['chemistry','90'],['statistics','90']] as const){
  const program=getProgram(subject)!;
  const topics=allTopics(program);
  const upto=topics.findIndex(t=>t.id===topicId);
  let progress=emptyProgress();
  for(const t of topics.slice(0,upto))progress=completeTopic(progress,subject,t.id,new Date());
  localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));
  const {unmount}=render(await Page({params:Promise.resolve({subject,topic:topicId})}));
  const heading=screen.getByRole('heading',{name:'Readings and evidence'});
  const links=within(heading.closest('section')!).getAllByRole('link');
  expect(links.length).toBe(2);
  for(const link of links) expect(link.getAttribute('href')).toMatch(/^https:\/\/\S+$/);
  unmount();
  localStorage.clear();
 }
});
