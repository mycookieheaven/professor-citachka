import {hasUsableTips, professorTipLabels} from '@/lib/lesson-extras';
import type {ProfessorTip} from '@/lib/lesson-extras';

/**
 * The notes panel.
 *
 * Placed immediately after the first explanation, because a highlight is only a
 * highlight while the idea is still in front of the reader; a list of remarks
 * collected at the foot of a long lesson reads as an appendix and gets skipped.
 *
 * Nothing here is interactive. The cards are a list, not buttons, so read-aloud
 * announces them as prose rather than as controls.
 */
export function ProfessorTips({tips}:{tips?:ProfessorTip[]}){
 if(!hasUsableTips(tips))return null;
 return <section className="learning-panel professor-tips" aria-label="Professor Citachka notes">
  <h2>Professor Citachka notes</h2>
  <ul className="professor-tip-list">
   {tips.map((tip,index)=><li key={`${tip.kind}-${index}`} className={`professor-tip professor-tip-${tip.kind}`}>
    <span className="professor-tip-kind">{professorTipLabels[tip.kind]}</span>
    <p>{tip.text}</p>
   </li>)}
  </ul>
 </section>;
}
