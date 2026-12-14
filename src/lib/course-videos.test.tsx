import {expect,it,vi} from 'vitest';
import {render,screen} from '@testing-library/react';
import Page from '@/app/learn/[subject]/[topic]/page';
import {allTopics,getProgram,programs} from '@/lib/programs';
import {lessonVideos} from '@/lib/course-videos';
import {emptyProgress,completeTopic,STORAGE_KEY} from '@/lib/progress';
vi.mock('next/navigation',()=>({useRouter:()=>({push:vi.fn()}),notFound:()=>{throw new Error('NOT_FOUND');}}));

it('points every video at a real lesson and a well formed YouTube id',()=>{
  const keys=new Set(programs.flatMap(p=>allTopics(p).map(t=>`${p.id}/${t.id}`)));
  for(const [key,videos] of Object.entries(lessonVideos)){
    expect(keys.has(key), `${key} is not a published lesson`).toBe(true);
    expect(videos.length).toBeGreaterThan(0);
    for(const video of videos){
      expect(video.id).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(video.title.length).toBeGreaterThan(15);
      expect(video.channel.length).toBeGreaterThan(3);
      expect(video.note.trim().length).toBeGreaterThanOrEqual(80);
    }
  }
  /* The point of this list is restraint: it must stay a minority of lessons. */
  const total=programs.reduce((n,p)=>n+allTopics(p).length,0);
  expect(Object.keys(lessonVideos).length).toBeLessThan(total*0.05);
});

it('embeds a video panel on a lesson that has one, and nothing on a lesson that does not',async()=>{
  for(const [subject,topicId,expected] of [['chemistry','01',1],['chemistry','02',0],['statistics','30',1],['neuroscience','04',1],['adhd-autism','16',1]] as const){
    const program=getProgram(subject)!;
    const topics=allTopics(program);
    const upto=topics.findIndex(t=>t.id===topicId);
    let progress=emptyProgress();
    for(const t of topics.slice(0,upto))progress=completeTopic(progress,subject,t.id,new Date());
    localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));
    const {unmount,container}=render(await Page({params:Promise.resolve({subject,topic:topicId})}));
    const frames=container.querySelectorAll('iframe');
    expect(frames.length).toBe(expected);
    for(const frame of frames){
      expect(frame.getAttribute('src')).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}$/);
      expect(frame.getAttribute('title')).toBeTruthy();
    }
    if(expected>0) expect(screen.getByRole('heading',{name:'Watch, if watching helps'})).toBeTruthy();
    unmount();
    localStorage.clear();
  }
});
